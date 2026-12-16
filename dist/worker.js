importScripts('./plot-runtime.js?v=6.6.0');
const root = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
let runtime;
let coreReady=false, graphFontReady=false;
const optionalReady=new Set();
let spent = 0, clipped = false;
function write(line) {
  const chunk = String(line).slice(0, 6000) + '\n';
  if (spent + chunk.length <= 48000) {
    spent += chunk.length;
    postMessage({type:'output', text:chunk});
  } else if (!clipped) {
    clipped = true; postMessage({type:'output', text:'[출력이 길어 일부만 표시했어요.]\n'});
  }
}
self.onmessage = async ({data}) => {
  spent = 0; clipped = false;
  let globals;
  try {
    if(/^\s*%pip\b/m.test(data.code))throw new Error('Colab의 %pip 명령은 브라우저 편집기에서 실행할 수 없어요. 위 환경 준비 코드는 Colab에서 실행하고, 여기에는 파이썬 풀이만 입력해 주세요.');
    if (!runtime) {
      postMessage({type:'status', text:'Python 처음 불러오는 중…'});
      importScripts(root+'pyodide.js');
      runtime = await loadPyodide({indexURL:root});
    }
    if(!coreReady){
      postMessage({type:'status', text:'NumPy · Pandas · Matplotlib을 처음 준비하는 중…'});
      await runtime.loadPackage(['numpy','pandas','matplotlib']);
      coreReady=true;
    }
    if(!optionalReady.has('seaborn')&&/\b(?:import\s+seaborn|from\s+seaborn\s+import)\b/.test(data.code)){
      postMessage({type:'status',text:'Seaborn을 준비하는 중…'});
      await runtime.loadPackage('micropip');
      await runtime.runPythonAsync('import micropip; await micropip.install("seaborn==0.13.2")');
      optionalReady.add('seaborn');
    }
    if(!optionalReady.has('plotly')&&/\b(?:import\s+plotly|from\s+plotly\s+import)\b/.test(data.code)){
      postMessage({type:'status',text:'Plotly를 준비하는 중…'});
      await runtime.loadPackage('micropip');
      await runtime.runPythonAsync('import micropip; await micropip.install("plotly==6.1.2")');
      optionalReady.add('plotly');
    }
    runtime.setStdout({batched:()=>{}});
    runtime.setStderr({batched(line){postMessage({type:'diagnostic',text:String(line).slice(0,1500)});}});
    postMessage({type:'status', text:'필요한 라이브러리 확인 중…'});
    if(((data.chapter>=8&&data.chapter!==17)||/\bsklearn\b/.test(data.code))&&!optionalReady.has('scikit-learn')){
      postMessage({type:'status',text:'머신러닝 실험실 · 사이킷런을 처음 준비하고 있어요…'});
      await runtime.loadPackage('scikit-learn');
      optionalReady.add('scikit-learn');
    }
    await runtime.loadPackagesFromImports(data.code);
    runtime.setStdout({batched:write});
    postMessage({type:'status', text:'코드 실행 중…'});
    globals = runtime.toPy({});
    await runtime.runPythonAsync(`import os, sys
os.environ['MPLBACKEND'] = 'Agg'
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
def display(*values):
    for value in values:
        print(value.to_string() if hasattr(value, "to_string") else value)
if 'matplotlib.pyplot' in sys.modules:
    sys.modules['matplotlib.pyplot'].close('all')`,{globals});
    if(!graphFontReady&&(data.graphTask||/\b(?:plt|matplotlib|sns|seaborn)\b|\.plot\b/.test(data.code))){
      try{
        const response=await fetch('./momo-graph-kr.otf');
        if(!response.ok)throw new Error('font unavailable');
        runtime.FS.writeFile('/tmp/momo-graph-kr.otf',new Uint8Array(await response.arrayBuffer()));
        await runtime.runPythonAsync("from matplotlib import font_manager, rcParams; font_manager.fontManager.addfont('/tmp/momo-graph-kr.otf'); rcParams['font.family'] = font_manager.FontProperties(fname='/tmp/momo-graph-kr.otf').get_name(); rcParams['axes.unicode_minus'] = False",{globals});
        graphFontReady=true;
      }catch{ /* Graphs are still available with the default font. */ }
    }
    globals.set('_momo_plot_spec',JSON.stringify(data.graphTask||null));
    await runtime.runPythonAsync(plotPrepare,{globals});
    let value = await runtime.runPythonAsync(data.code,{globals});
    if (value !== undefined && value !== null) {
      try {
        const result=value.toString();
        if(!/matplotlib|BarContainer|Line2D|PathCollection|Axes\(|Wedge|Text\(/.test(result))write(result);
      } finally {if (typeof value.destroy === 'function') value.destroy();}
    }
    const plots = await runtime.runPythonAsync(plotCollect,{globals});
    for(const plot of JSON.parse(plots)) postMessage({type:'plot',...plot});
    await runtime.runPythonAsync(plotCleanup,{globals});
    globals.destroy();globals=null;
    postMessage({type:'done'});
  } catch (err) {
    postMessage({type:'failed', text:String(err).slice(0,12000)});
  } finally { if(globals){try{await runtime.runPythonAsync(plotCleanup,{globals})}catch{} globals.destroy();} }
};
