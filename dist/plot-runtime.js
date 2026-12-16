// Plot capture lives in the browser Python worker, not on the game server.
const plotPrepare = String.raw`
import matplotlib
matplotlib.use('Agg', force=True)
import matplotlib.pyplot as plt
from matplotlib.axes import Axes
import numpy as np
import io, base64, json, functools
plt.close('all')
_momo_spec = json.loads(_momo_plot_spec)
_momo_images = []
_momo_matched = set()
_momo_originals = {}
_momo_show = plt.show
def _momo_equal(actual, expected):
    try:
        a, b = np.asarray(actual), np.asarray(expected)
        if a.shape != b.shape:
            return False
        if np.issubdtype(a.dtype, np.number) and np.issubdtype(b.dtype, np.number):
            return bool(np.allclose(a, b, rtol=1e-6, atol=1e-8))
        return bool(np.array_equal(a, b))
    except Exception:
        return False
def _momo_args(args, kwargs, index, name):
    return args[index] if len(args)>index else kwargs.get(name)
def _momo_check(kind, ax, args, kwargs, result):
    if not _momo_spec or kind != _momo_spec.get('kind'):
        return
    x = _momo_args(args, kwargs, 0, 'x')
    y = None
    if kind == 'plot':
        for line in result:
            if _momo_equal(line.get_xdata(), _momo_spec['x']) and _momo_equal(line.get_ydata(), _momo_spec['y']):
                _momo_matched.add(ax.figure)
        return
    if kind == 'bar':
        y = _momo_args(args, kwargs, 1, 'height')
    elif kind == 'scatter':
        y = _momo_args(args, kwargs, 1, 'y')
    elif kind == 'pie':
        labels = kwargs.get('labels', args[2] if len(args)>2 else None)
        if not _momo_equal(labels, _momo_spec['labels']):
            return
    if not _momo_equal(x, _momo_spec['x']):
        return
    if 'y' in _momo_spec and not _momo_equal(y, _momo_spec['y']):
        return
    _momo_matched.add(ax.figure)
def _momo_wrap(kind, original):
    @functools.wraps(original)
    def wrapper(ax, *args, **kwargs):
        result = original(ax, *args, **kwargs)
        try:
            _momo_check(kind, ax, args, kwargs, result)
        except Exception:
            pass
        return result
    return wrapper
if _momo_spec:
    for _momo_kind in ('bar','plot','scatter','hist','boxplot','pie'):
        _momo_originals[_momo_kind] = getattr(Axes, _momo_kind)
        setattr(Axes, _momo_kind, _momo_wrap(_momo_kind, _momo_originals[_momo_kind]))
def _momo_capture(*args, **kwargs):
    for number in plt.get_fignums():
        if len(_momo_images)>=4:
            break
        fig=plt.figure(number)
        buffer=io.BytesIO()
        fig.savefig(buffer, format='png', dpi=95, bbox_inches='tight')
        if buffer.tell()<1500000:
            _momo_images.append(dict(src=base64.b64encode(buffer.getvalue()).decode('ascii'),matched=fig in _momo_matched))
    plt.close('all')
plt.show = _momo_capture
`;
const plotCollect = String.raw`
_momo_capture()
json.dumps(_momo_images)
`;
const plotCleanup = String.raw`
if '_momo_show' in globals():
    plt.show = _momo_show
    for _momo_kind, _momo_original in _momo_originals.items():
        setattr(Axes, _momo_kind, _momo_original)
    plt.close('all')
`;
if(typeof module!=='undefined')module.exports={plotPrepare,plotCollect,plotCleanup};
