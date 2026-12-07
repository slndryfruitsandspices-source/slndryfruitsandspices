import json,re
L=[("Almonds",[("California Almonds",850,1),("Mamra Almonds",2400,1),("Gurbandi Almonds",1150,0)]),
("Cashews",[("W180 Cashews",1250,1),("W240 Cashews",1050,0),("W320 Cashews",900,1)]),
("Pistachios",[("Salted Pistachio",1650,1),("Roasted Pistachio",1700,0)]),
("Walnuts",[("Walnut Kernels",1100,0),("Walnut Inshell",650,0)]),
("Raisins",[("Black Raisins",520,0),("Golden Raisins",480,1),("Green Raisins",560,0)]),
("Dates",[("Medjool Dates",1400,1),("Ajwa Dates",1800,0),("Kimia Dates",450,0),("Safawi Dates",950,0)]),
("Figs",[("Premium Figs",1200,0)]),("Apricots",[("Dried Apricots",780,0)]),
("Seeds",[("Pumpkin Seeds",620,0),("Sunflower Seeds",360,0),("Chia Seeds",420,0),("Flax Seeds",240,0)]),
("Spices",[("Turmeric Powder",260,0),("Red Chilli Powder",380,1),("Coriander Powder",220,0),("Cumin Seeds",480,0),("Black Pepper",780,0),("Cardamom",3200,1),("Cloves",1300,0),("Cinnamon",640,0),("Star Anise",1500,0),("Nutmeg",1900,0),("Mace",3600,0)]),
("Masalas",[("Garam Masala",640,0),("Biryani Masala",720,1),("Kitchen King Masala",560,0)]),
("Gift Packs",[("Dry Fruit Gift Box Small",799,0),("Dry Fruit Gift Box Medium",1499,1),("Dry Fruit Gift Box Premium",2999,1)])]
out=[];i=1
for cat,items in L:
  for n,p,b in items:
    gift=cat=="Gift Packs"
    s=re.sub(r"[^a-z0-9]+","-",n.lower()).strip("-")
    out.append({"id":i,"slug":s,"sku":f"SLN-{i:03d}","name":n,"category":cat,
     "price":p,"weight":"1 box" if gift else "1kg","image":f"/products/{s}.jpg",
     "description":f"{n} sourced fresh and packed in small batches by SLN Dry Fruits & Spices.",
     "benefits":["Fresh and naturally processed","Hygienically packed","Rich in nutrients"],
     "featured":i%4==1,"bestSeller":bool(b),
     "options":[] if gift else [{"weight":"250g","price":round(p*.27)},{"weight":"500g","price":round(p*.52)},{"weight":"1kg","price":p}]})
    i+=1
json.dump(out,open("data/products.json","w"),indent=1,ensure_ascii=False);print(len(out))
