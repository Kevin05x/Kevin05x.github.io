#!/usr/bin/env python3
"""Convierte las fotos propias del hotel a WebP livianas. Uso: python3 -I optimizar.py <origen> <destino>"""
import sys,os
from PIL import Image,ImageOps
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
G="galeria__fotos__";I="images__instalaciones__inicio__";T="galeria__turismo__";R="images__scroll_restaurant_";B="images__scroll_bar_"
# clave: (archivo, ancho, alto, centro_x, centro_y, KB objetivo)
M={
 "hero":(I+"Dordeanhotel__04.jpg",1600,900,.62,.5,125),
 "calle":(G+"El_Hotel_6.jpg",1200,720,.4,.5,80),
 "patio":(G+"El_Hotel_4.jpg",1400,820,.5,.5,95),
 "patio_v":(G+"El_Hotel_1.jpg",720,960,.5,.55,62),
 "balcones":(G+"El_Hotel_3.jpg",900,600,.5,.5,48),
 "sala":(G+"El_Hotel_2.jpg",900,560,.5,.5,42),
 "aldaba":(G+"El_Hotel_5.jpg",900,560,.3,.5,28),
 "pasillo":("images__Dordeanhotel_Chachapoyas.jpg",760,560,.5,.5,38),
 "comedor":(G+"Restaurante_1.jpg",1400,700,.5,.5,80),
 "bar":(G+"Bar_1.jpg",1400,800,.4,.5,90),
 "neon":(G+"Bar_6.jpg",1200,720,.55,.5,72),
 "barman":("images__instalaciones__bar__Dordean_bar_barra.jpg",640,880,.5,.5,48),
 "mesa":("images__instalaciones__restaurante__Dordean__102.jpg",1400,760,.5,.5,100),
 "servicio":("images__instalaciones__nuestros_servicios__Dordeanhotel05.jpg",900,560,.5,.5,40),
 "h_simple":(I+"i_h_simple.jpg",640,820,.5,.5,40),
 "h_doble":(I+"i_h_doble.jpg",640,820,.5,.5,40),
 "h_matri":(I+"i_h_matrimonial.jpg",640,820,.5,.5,40),
 "h_delux":(I+"i_h_delux.jpg",640,820,.5,.5,40),
 "h_ancha":("images__instalaciones__habitaciones__Dordeanhotel__001.jpg",1400,800,.5,.5,80),
 "h_deluxw":(G+"Habitaciones_2.jpg",1000,620,.5,.5,52),
 "h_sofa":(G+"Habitaciones_1.jpg",900,560,.5,.5,40),
 "h_bano":(G+"Habitaciones_5.jpg",760,520,.5,.5,30),
 "h_cojines":(G+"Habitaciones_6.jpg",900,600,.5,.5,42),
 "p_lomo":(G+"Restaurante_2.jpg",760,560,.5,.5,48),
 "p_sliders":(G+"Restaurante_3.jpg",600,800,.5,.6,45),
 "p_desayuno":(G+"Restaurante_4.jpg",600,800,.5,.65,45),
 "p_tamal":(G+"Restaurante_5.jpg",600,750,.5,.5,42),
 "p_01":(R+"001.jpg",620,440,.5,.5,32),"p_03":(R+"003.jpg",620,440,.5,.5,32),"p_04":(R+"004.jpg",620,440,.5,.5,30),
 "p_05":(R+"005.jpg",620,440,.5,.5,32),"p_07":(R+"007.jpg",620,440,.5,.5,34),"p_08":(R+"008.jpg",620,440,.5,.5,36),
 "p_10":(R+"010.jpg",620,440,.5,.5,34),"p_14":(R+"014.jpg",620,440,.5,.5,36),"p_18":(R+"018.jpg",620,440,.5,.5,30),
 "c_rojo":(G+"Bar_2.jpg",560,820,.5,.55,40),"c_humo":(G+"Bar_3.jpg",560,820,.5,.55,40),"c_sour":(G+"Bar_4.jpg",560,820,.5,.6,36),
 "c_cobre":(G+"Bar_5.jpg",560,820,.5,.55,40),"c_colibri":(B+"6.jpg",620,440,.5,.5,34),"c_barro":(B+"5.jpg",620,440,.5,.5,34),
 "plaza":("images__chachapoyas_ciudad_dordean.jpg",1200,700,.5,.5,95),
 "gocta_pano":("images__instalaciones__bienvenidos__Dordeanhotel_001.jpg",1600,620,.4,.5,100),
 "kuelap_ancha":("images__turismo-slider-01.jpg",1400,780,.5,.5,100),
 "artesanas":("images__instalaciones__el_hotel__Alfareria-Huancas-11.jpg",1000,640,.5,.5,68),
 "colibri":(I+"i_p_006.jpg",640,880,.5,.45,38),
 "d_kuelap":("images__turismo_p_kuelap.jpg",700,700,.5,.5,70),
 "d_karajia":("images__turismo_p_karajia.jpg",700,700,.5,.5,70),
 "d_gocta":("images__turismo_p_gocta.jpg",700,700,.5,.5,70),
 "d_quiocta":("images__turismo_p_quiocta.jpg",700,700,.5,.5,55),
 "d_leyme":("images__turismo_p_museo_leymebamba.jpg",700,700,.5,.5,65),
 "d_sonche":("images__turismo_p_huancas_canon_sonche.jpg",700,700,.5,.5,60),
 "d_revash":("images__turismo_p_revash.jpg",700,700,.5,.5,62),
 "d_kuelap2":(T+"kuelap__09.jpg",900,600,.5,.5,60),"d_karajia2":(T+"sarcofagos_de_karajia__02.jpg",900,600,.5,.5,60),
 "d_gocta2":(T+"catarata_de_gocta__02.jpg",900,600,.5,.5,60),"d_quiocta2":(T+"cavernas_de_quiocta__05.jpg",900,600,.5,.5,52),
 "d_leyme2":(T+"museo_de_leymebamba__04.jpg",900,600,.5,.5,52),"d_sonche2":(T+"huancas_canon_del_sonche__04.jpg",900,600,.5,.5,55),
 "d_revash2":(T+"revash__06.jpg",900,600,.5,.5,60),
}
for n in range(1,10):
    M["q%d"%n]=("images__p_paq_tour_0%d.jpg"%n,800,500,.5,.5,48)
def guardar(im,out,kb):
    kb=kb*.66
    if im.width>1000: im=im.resize((int(im.width*.86),int(im.height*.86)),Image.LANCZOS)
    for q in range(76,30,-4):
        im.save(out,"WEBP",quality=q,method=6)
        if os.path.getsize(out)<=kb*1024: return
tot=0
for k,(f,w,h,cx,cy,kb) in M.items():
    p=os.path.join(src,f)
    if not os.path.exists(p): print("FALTA",k,f); continue
    im=ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    esc=min(1,max(w/im.width,h/im.height))
    if max(w/im.width,h/im.height)>1: w,h=int(w/max(w/im.width,h/im.height)),int(h/max(w/im.width,h/im.height))
    im=ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(cx,cy))
    o=os.path.join(dst,k+".webp"); guardar(im,o,kb); tot+=os.path.getsize(o)
# logos: recortar márgenes y conservar transparencia
for k,f in (("logo","images__logo_bordean.png"),("logo_b","images__logo_bordean_b.png")):
    im=Image.open(os.path.join(src,f)).convert("RGBA"); bb=im.getchannel("A").getbbox(); im=im.crop(bb)
    o=os.path.join(dst,k+".webp"); im.save(o,"WEBP",quality=92,method=6); tot+=os.path.getsize(o); print(k,im.size)
print(len(os.listdir(dst)),"archivos",tot//1024,"KB")
