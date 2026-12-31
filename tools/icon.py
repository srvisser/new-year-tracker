from PIL import Image, ImageDraw
S=1024; im=Image.new('RGB',(S,S),'#16245c'); d=ImageDraw.Draw(im)
d.ellipse((212,212,812,812),fill='#ffc933')
d.rounded_rectangle((484,290,540,540),28,fill='#16245c')   # both hands at twelve
d.ellipse((462,462,562,562),fill='#16245c')
for n in (180,192,512): im.resize((n,n),Image.LANCZOS).save(f'docs/icon-{n}.png')
