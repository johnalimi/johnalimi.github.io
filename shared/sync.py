#!/usr/bin/env python3
"""Copy shared/react.js into each game between /*GRX:BEGIN ... /*GRX:END*/ markers."""
import pathlib,re,sys
src=(pathlib.Path(__file__).parent/'react.js').read_text().strip()
home=pathlib.Path.home()/'Documents'
for g in ['Whot','Ludo','Imposter','Chess']:
    p=home/g/'index.html';s=p.read_text()
    n=len(re.findall(r'/\*GRX:BEGIN',s))
    if n!=1:sys.exit(f'{g}: expected one GRX marker, found {n}')
    s2=re.sub(r'/\*GRX:BEGIN.*?/\*GRX:END\*/',lambda m:src,s,flags=re.S)
    p.write_text(s2);print(g,'synced' if s2!=s else 'unchanged')
