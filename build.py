import glob, os
base = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(base, 'src')
tpl = open(os.path.join(src, 'index.template.html'), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read().rstrip() for f in sorted(glob.glob(os.path.join(src, '*.js'))))
out = tpl.replace('/*__BUNDLE__*/', js)
open(os.path.join(base, 'index.html'), 'w', encoding='utf-8').write(out)
print('built', len(out), 'chars')
