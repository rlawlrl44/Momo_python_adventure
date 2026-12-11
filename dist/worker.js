const root = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
let runtime;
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
    if (!runtime) {
      postMessage({type:'status', text:'Python 처음 불러오는 중…'});
      importScripts(root+'pyodide.js');
      runtime = await loadPyodide({indexURL:root});
    }
    runtime.setStdout({batched:write});
    runtime.setStderr({batched:write});
    postMessage({type:'status', text:'필요한 라이브러리 확인 중…'});
    await runtime.loadPackagesFromImports(data.code);
    postMessage({type:'status', text:'코드 실행 중…'});
    globals = runtime.toPy({});
    await runtime.runPythonAsync(`import os, sys
os.environ['MPLBACKEND'] = 'Agg'
def display(*values):
    for value in values:
        print(value.to_string() if hasattr(value, "to_string") else value)
if 'matplotlib.pyplot' in sys.modules:
    sys.modules['matplotlib.pyplot'].close('all')`,{globals});
    let value = await runtime.runPythonAsync(data.code,{globals});
    if (value !== undefined && value !== null) {
      try {write(value.toString());} finally {if (typeof value.destroy === 'function') value.destroy();}
    }
    const plots = await runtime.runPythonAsync(`def _lab_collect_plots():
    import sys, io, base64, json
    plt = sys.modules.get('matplotlib.pyplot')
    if not plt:
        return '[]'
    images = []
    for number in plt.get_fignums()[:4]:
        canvas = io.BytesIO()
        plt.figure(number).savefig(canvas, format='png', dpi=85, bbox_inches='tight')
        if canvas.tell() < 2000000:
            images.append(base64.b64encode(canvas.getvalue()).decode('ascii'))
    plt.close('all')
    return json.dumps(images)
_lab_collect_plots()`,{globals});
    for(const src of JSON.parse(plots)) postMessage({type:'plot', src});
    postMessage({type:'done'});
  } catch (err) {
    postMessage({type:'failed', text:String(err).slice(0,12000)});
  } finally { globals?.destroy(); }
};
