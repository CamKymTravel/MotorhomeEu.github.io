/* PASS432: correct unrelated reusable illustration photos with 17 Wikimedia
   Commons files depicting the named venue or specific landscape. Each entry
   was checked against its Commons file description and image licence.
   Never imply an unrelated fallback is the actual place. */
(function(){
  // [Commons filename, author, licence description, licence URL,
  //  accurate subject caption, match specificity]
  const exact={
    'cam-pass314-050':[
      'Museo delle Antiche scatole di latta.jpg','Frederick Sporchia','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Museum of Antique Tin Boxes in Gerano, Italy','exact venue'],
    'cam-pass315-059':[
      'Espace Jean Tinguely Niki de Saint-Phalle.jpg','Christophe Badoux','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual Espace Jean Tinguely–Niki de Saint Phalle museum in Fribourg, Switzerland','exact venue'],
    'cam-pass316-008':[
      'Manneken Pis, GardeRobe, Finland, Traditional Finnish Costume.jpg','Bdx','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/',
      'Actual costume displayed inside the GardeRobe MannekenPis museum in Brussels','exact venue'],
    'cam-pass422-043':[
      'Varbuse postijaama hooned 2013-08.jpg','Vaido Otsar','CC BY-SA 3.0 EE','https://creativecommons.org/licenses/by-sa/3.0/ee/',
      'Actual Varbuse historic post-station buildings now housing the Estonian Road Museum','exact venue'],
    'cam-pass422-042':[
      'Ahhaa Tartu web-1002 01.jpg','Märt Kose','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',
      'Actual science and illusion exhibit inside AHHAA Science Centre, Tartu','exact venue'],
    'cam-pass422-041':[
      'Kihnu muuseum 2023 01.jpg','Vaido Otsar','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Kihnu Museum building in Estonia photographed in 2023','exact venue'],
    'cam-pass317-041':[
      "A gate of Munchausen's museum.jpg",'Laima Gūtmane (Simka)','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual gate to the Baron Münchhausen Museum at Dunte, Latvia','exact venue'],
    'cam-pass421-014':[
      'Riisa raba, Soomaa rahvuspark 1.jpg','Marrx','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Riisa Bog boardwalk in Soomaa National Park, Estonia','exact place'],
    'cam-pass422-039':[
      'Pääsküla raba.JPG','Rita Helisma','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual Pääsküla Bog and its nature trail near Tallinn, Estonia','exact place'],
    'cam-pass422-040':[
      'Tolkuse raba õpperada.jpg','Uku Kruusamägi','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual boardwalk at Tolkuse Bog beside the Rannametsa nature trail, Estonia','exact place'],
    'cam-pass314-080':[
      'Modrý Kameň - hrad.jpg','Ladislav Luppa','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Modrý Kameň Castle, home of the puppet and toy museum in Slovakia','exact venue'],
    'cam-pass315-033':[
      'Suit of Armor Samurai Museum Berlin.jpg','Neomicro','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Japanese armour exhibited inside the Samurai Museum in Berlin','exact venue'],
    'cam-pass315-031':[
      'DesignPanoptikumBerlin-W-2871.jpg','B-like-Berlin','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual unusual industrial-object display at Berlin DesignPanoptikum','exact venue'],
    'cam-pass422-044':[
      'Jussi nõmm.JPG','Marko Vainu','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual open Jussi Heath landscape in Põhja-Kõrvemaa, Estonia','exact place'],
    'cam-pass422-081':[
      'Säbelschnäbler über dem Langwarder Groden im Nationalpark Niedersächsisches Wattenmeer-2025-msu-8059-.jpg',
      'Matthias Süßen','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual avocet flying over Langwarder Groden saltmarsh in the German Wadden Sea','exact place'],
    'cam-pass422-082':[
      'Kahn boats in Lübbenau canal.jpg','TricksterWildcat','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual traditional Spreewald Kahn boats on a canal in Lübbenau, Germany','exact place'],
    'cam-pass422-030':[
      'Vaade Seli rabale.jpg','Salura','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Seli Bog wetland landscape in the same Simisalu–Matsimäe trail area; regional context, not the full trail','regional landscape']
  };
  for(const [id,[filename,author,licence,licenceUrl,alt,scope]] of Object.entries(exact)){
    const previous=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!previous?.src||!previous.url){console.warn('Pass432 skipped image with missing previous record:',id);continue;}
    const file=encodeURIComponent(filename);
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...previous,
      src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+file+'?width=960',
      url:'https://commons.wikimedia.org/wiki/File:'+file,
      alt,credit:author+' · '+licence+' · '+scope,
      license_url:licenceUrl,
      representativeForDifferentPlace:false,subjectCheckNeeded:false,
      fallbackSrc:previous.src,
      fallbackUrl:previous.url,
      fallbackAlt:'ILLUSTRATIVE FALLBACK ONLY — an earlier related-subject image, not the exact location: '+(previous.alt||'related experience'),
      fallbackCredit:'ILLUSTRATIVE ONLY — not the named venue or location. Original source: '+(previous.credit||previous.url),
    };
  }
  window.__kymPass432CorrectedPhotos=Object.keys(exact);
})();

/* PASS433: eleven more location/subject-correct Commons pictures, researched
   against the actual file pages and licence details. Existing source pictures
   remain explicitly labelled as illustrative fallbacks. */
(function(){
  const corrections={
    'cam-pass314-073':[
      'Pumping engine Cruquius.jpg','Caspar Ruhe','CC BY-SA 2.5','https://creativecommons.org/licenses/by-sa/2.5/',
      'Actual giant steam pumping engine at the Cruquius Museum in the Netherlands','exact museum exhibit'],
    'cam-pass316-022':[
      'Entrance display of the Gouda Cheese Experience in Gouda (18-10-2025).jpg','Stck w','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual entrance display inside Gouda Cheese Experience in Gouda, Netherlands','exact venue'],
    'cam-pass315-052':[
      'Pyynikki observation tower doughnut cafe on 1st May 2016.jpg','Lauren Stevens','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Pyynikki observation tower doughnut café in Tampere, Finland','exact venue'],
    'cam-pass315-045':[
      'Making polkagrisar.jpg','Niklas Morberg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/',
      'Actual peppermint polkagris sweets being made in Gränna, Sweden','exact town and craft'],
    'cam-pass315-062':[
      '20261107 151150 Welsh cakes getting made in Cardiff Market (Cardiff Bakestones).jpg',
      'Bearas','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Welsh cakes being cooked on a bakestone at Cardiff Market in November 2026','exact named market'],
    'cam-pass314-063':[
      'Maison du Gruyère - 02.jpg','Jan Beránek','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual Gruyère cheesemaking inside Maison du Gruyère demonstration dairy','exact venue'],
    'cam-pass314-064':[
      'Stein Schaukäserei.jpg','Corradox','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual Appenzeller show dairy in Stein AR, Switzerland','exact venue'],
    'cam-pass315-094':[
      'Fontaine à bière Zalec2.jpg','Bertrouf','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Actual Žalec beer fountain in Slovenia','exact venue'],
    'cam-pass316-079':[
      'Horicke trubicky (1).jpg','MOs810','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',
      'Genuine Hořické trubičky rolled wafers; product photo not taken in Hořice','correct product, other photo location'],
    'cam-pass316-010':[
      'Bruxelles Galeries Royales Saint-Hubert.jpg','Cruccone','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
      'Actual Galeries Royales Saint-Hubert arcade in Brussels where historic chocolatiers trade','exact shopping arcade'],
    'cam-pass315-025':[
      'Nürnberg Lebkuchenladen.jpg','Chikorita','CC BY-SA 3.0 DE','https://creativecommons.org/licenses/by-sa/3.0/de/',
      'Actual Nuremberg Lebkuchen shop; regional craft context, not a particular hands-on cooking class','same-city food illustration']
  };
  for(const [id,[file,author,licence,licenceUrl,alt,scope]] of Object.entries(corrections)){
    const previous=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!previous?.src||!previous.url){console.warn('Pass433 skipped missing photo record:',id);continue;}
    const encoded=encodeURIComponent(file);
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...previous,
      src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encoded+'?width=960',
      url:'https://commons.wikimedia.org/wiki/File:'+encoded,
      alt,credit:author+' · '+licence+' · '+scope,
      license_url:licenceUrl,subjectCheckNeeded:false,representativeForDifferentPlace:false,
      fallbackSrc:previous.src,fallbackUrl:previous.url,
      fallbackAlt:'ILLUSTRATIVE FALLBACK ONLY — earlier related picture, not this named location: '+(previous.alt||'related experience'),
      fallbackCredit:'ILLUSTRATIVE ONLY — not the named venue. Earlier image source: '+(previous.credit||previous.url)};
  }
  window.__kymPass433CorrectedPhotos=Object.keys(corrections);
})();

/* PASS434: wide photo-subject correction batch. Each Commons file page was
   checked for the depicted subject, credit and licence. Photos representing a
   type of experience rather than an actual named venue say so plainly. */
(function(){
  const licences={
    'BY4':['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
    'BY2':['CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
    'SA4':['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
    'SA3':['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
    'SA2':['CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/'],
    'CC0':['CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
    'PD':['Public domain','https://creativecommons.org/publicdomain/mark/1.0/']
  };
  // id: [Commons filename, author, licence key, truthful alt, photograph scope]
  const corrections={
    // Farm, animals and countryside: do not use English sheep for every farm.
    'cam-pass313-023':['Alpacas in the Alps.jpg','Spacr1','SA4','Alpacas in the Alps; species illustration, not the Løyle Farm animals in Norway','illustrative alpacas, different location'],
    'cam-pass314-032':['Jacob sheep at Moor Hall Farm - geograph.org.uk - 1132839.jpg','Evelyn Simak','SA2','Jacob sheep photographed at Moor Hall Farm in England, illustrating the breed rather than the Wales farm','illustrative breed, different farm'],
    'cam-pass314-039':['Alpaca farm - geograph.org.uk - 5104581.jpg','Bill Harrison','SA2','Alpaca farm photograph in the UK; illustrative animals, not Gáinne Mór Alpacas in Donegal','illustrative alpacas, different farm'],
    'cam-pass314-100':['Reindeer Lapland Finland 01.jpg','Paasikivi','SA4','Reindeer genuinely photographed in Finnish Lapland; regional illustration of a Lapland animal visit','correct species and region, not a named operator'],
    'cam-pass421-011':['Ostrich 02.jpg','Tony Wills','SA3','An ostrich on a farm in New Zealand; ostrich species illustration, not the Muhu Island farm in Estonia','illustrative ostrich, different country'],
    'cam-pass421-029':['The Amelia Trust Farm - geograph.org.uk - 1028317.jpg','John Lord','SA2','Actual Amelia Trust Farm in the Vale of Glamorgan, Wales','exact named farm'],
    // Orchard, cheese and farm food, replacing an unrelated Bay of Kotor view.
    'cam-pass314-007':['Apple Orchard.jpg','Boothsift','SA4','Apple orchard illustration; not Holmen Farm in Norway','illustrative orchard, unverified venue'],
    'cam-pass314-036':['Apple Orchard.jpg','Boothsift','SA4','Apple orchard illustration; not Tipperary Apple Farm in Ireland','illustrative orchard, unverified venue'],
    'cam-pass314-071':['A dairy cow in Bemmel.jpg','Cultureel Gelderland','CC0','Dairy cow in Bemmel, Netherlands; regional dairy-farm illustration, not Pitteperk','illustrative dairy, different farm'],
    'cam-pass316-032':['Sheep cheese production.jpg','Emil76','SA3','Sheep-milk cheeses; cheese product illustration, not a photograph of the Jura farm museum','illustrative cheese, unspecified location'],
    'cam-pass316-097':['Oil presses.jpg','Dr Peter Tzeferis','SA4','Historic olive-oil presses at a Greek olive-oil museum; equipment illustration, not the Brač island press','illustrative equipment, different country'],
    'cam-pass316-100':['20140507 Paški sir cheese from Pag.jpg','Isiwal','SA3','Actual Paški sir sheep-milk cheese from the Croatian island of Pag','exact regional cheese product, not named producer'],
    'cam-pass317-069':['Sheep cheese production.jpg','Emil76','SA3','Sheep-milk cheeses; product illustration, not Zbojská shepherd farm in Slovakia','illustrative cheese, unverified farm'],
    'cam-pass421-020':['Apples in an orchard in Lofthus, Hardanger, Norway, 2025-tunliweb.jpg','Svein Magne Tunli','SA4','Apple trees actually photographed in Hardanger, Norway; not claimed to be Aga Sideri farm','correct region, different orchard'],
    // Workshops and traditional crafts, replacing a gingerbread museum reused everywhere.
    'cam-pass315-026':['Nürnberger Lebkuchen.jpg','Leon Brocard','BY2','Nuremberg Lebkuchen gingerbread; regional product illustration, not the Wicklein workshop itself','correct food and city, unspecified shop'],
    'cam-pass315-034':['Nürnberger Lebkuchen.jpg','Leon Brocard','BY2','Nuremberg Lebkuchen; local edible product, not a claimed outlet interior','correct food and city, unspecified shop'],
    'cam-pass316-033':['Macarons in Paris.jpg','Thomas Oboe Lee','SA4','Macarons actually photographed in Paris; a product illustration, not the named baking class','correct city and pastry, unspecified class'],
    'cam-pass316-058':['Museum of stained-glass, 1906 design. Ludwik Wojtyczko, 23 Krasińskiego avenue, Kraków, Poland.jpg','Zygmunt Put','SA4','Actual stained-glass museum building in Kraków; local glass craft context, not the named workshop room','correct city and glass craft, venue not verified'],
    'cam-pass317-039':['Suitu sieva & Suitu vīrs at Suiti cultural space.jpg','Suitu sieva','SA4','People wearing actual Suiti cultural costumes in Alsunga, Latvia','exact cultural area and tradition'],
    'cam-pass317-070':['Sheep cheese production.jpg','Emil76','SA3','Sheep-milk cheese illustration; not the specific Orava milking class','illustrative sheep cheese, unverified farm'],
    // Museums, war history and heritage: replace misplaced Nuremberg rally hall.
    'cam-pass315-023':['2019 Kunstbunker 01.jpg','Derzno','SA4','Actual Historischer Kunstbunker under Nuremberg Castle','exact named bunker museum'],
    'cam-pass315-081':['Display on 1937 Bombing of City - Museum of Peace - Gernika (Guernica) - Bascay - Spain - 01 (14627849952).jpg','Adam Jones','SA2','Actual 1937 bombing exhibit inside Gernika Peace Museum in Spain','exact named museum exhibit'],
    'cam-pass316-045':['MRU3.jpg','Wojsyl','SA3','Inside an actual tunnel at the Międzyrzecz Fortification Region in Poland','exact fortification tunnel system'],
    'cam-pass316-055':['Exploseum in Bydgoszcz (6).jpg','MOs810','SA4','Actual Exploseum former WWII explosives factory museum in Bydgoszcz, Poland','exact named museum'],
    'cam-pass316-071':['Vypustek 06.jpg','Lasy','SA3','Actual accommodation chamber inside Výpustek Cave in the Moravian Karst','exact named cave, not a wartime factory image'],
    // Distinct teams and sports, replacing an unrelated Rosenheim match.
    'cam-pass313-013':['2026-09-27 Dresdner Eislöwen gegen Ravensburg Towerstars (DEL2) by Sandro Halank–130.jpg','Sandro Halank','SA4','Actual Ravensburg Towerstars ice-hockey team in an away match against Dresden in September 2026','exact team, away game in Dresden'],
    'cam-pass313-032':['Pesäpallo match in Nurmijärvi.jpg','Juustila','SA4','Actual Finnish pesäpallo match in Nurmijärvi; same sport, not PattU team in Pori','same sport, different Finnish team'],
    'cam-pass313-051':['The Odyssey - Belfast.jpg','William Murphy','SA2','Actual Odyssey/SSE Arena in Belfast, home venue of the Belfast Giants; not a game photograph','exact hockey arena exterior'],
    'cam-pass315-012':['AaP-EE, Aalborg Gigantium 20191101 (ubt)-006.jpg','Tomasz Sienicki','BY4','Actual Aalborg Pirates versus Esbjerg Energy ice-hockey match at Gigantium in Aalborg','exact named team and home arena'],
    'cam-pass315-015':['Team Esbjerg vs København Håndbold.jpg','Thomas Dahlstrøm Nielsen','CC0','Actual Team Esbjerg handball match; handball illustration for an Esbjerg hockey-or-handball outing','exact Esbjerg handball team, not hockey'],
    'cam-pass315-036':['Arctic Eagles VS Stavanger Oilers! (5996917).jpg','U.S. Marine Corps / Justin Toledo','PD','Actual Narvik Arctic Eagles hockey event at Nordkraft Arena, Norway, in December 2019','exact named team and city, archival event'],
    'cam-pass315-048':['Pesäpallo match in Nurmijärvi.jpg','Juustila','SA4','Finnish pesäpallo match at Nurmijärvi; illustrates the sport, not the Kempele team','same sport, different Finnish team'],
    // Seals and reindeer, not the Friedrichskoog seal photograph at unrelated farms.
    'cam-pass313-026':['Alpaca farm - geograph.org.uk - 5104581.jpg','Bill Harrison','SA2','Alpacas on a UK farm; animal illustration, not the Killingmo alpaca walk in Norway','same species, different country'],
    'cam-pass314-101':['Reindeers in Lapland.jpg','Ypsilon','PD','Reindeer photographed in Lapland; animal illustration for Lapland reindeer and husky visits','correct regional species, not named operator'],
    'cam-pass422-007':['Fiskerimuseet, Esbjerg 1.jpg','Hjart','SA4','Actual Fisheries and Maritime Museum in Esbjerg, Denmark, which has a sealarium','exact named museum exterior, not seals in pool'],
    // Windmills, farm machinery, refreshments and heritage.
    'cam-pass316-084':['Cafe Slavia in Prague interior.jpg','DIMSFIKAS','SA3','Actual interior of Prague Café Slavia','exact named café'],
    'cam-pass317-035':['Traditional Tools for Butter and Cheese Production.jpg','Marinayvl','SA4','Traditional dairy tools; historical equipment illustration, not Milk Manor Berghof in Estonia','illustrative butter and cheese tools, other museum'],
    'cam-pass318-030':['Olive picking tool.JPG','Saintfevrier','PD','Traditional comb-shaped olive-picking tool shown in use in Greece; not a Cyprus orchard','illustrative tool, different country'],
    'cam-pass422-038':['Angla windmills, Estonia.JPG','Piret.kuub','SA3','Actual group of Angla windmills on Saaremaa Island, Estonia','exact named windmill group'],
    // Tea, cake and pastry: replace repeatedly used Sally Lunn bun-shop photo.
    'cam-pass315-060':['Kaffeehaus Zauner in Bad Ischl.jpg','For Everybody','SA3','Actual Café Zauner in Bad Ischl, Austria','exact named café'],
    'cam-pass315-063':['Welsh-cakes.jpg','NickySomerset','SA3','Welsh cakes for sale in Cardiff indoor market; product illustration, not MamGu in St Davids','same Welsh cake tradition, different shop'],
    'cam-pass315-068':['London - Twinings.jpg','Fred Romero','BY2','Actual historic Twinings tea-shop storefront on the Strand, London','exact named shop'],
    'cam-pass315-069':['Afternoon Tea - geograph.org.uk - 5336673.jpg','Anthony O’Neil','SA2','Afternoon tea serving; illustrative experience, not taken at the Chester Grosvenor','illustrative tea service, different venue'],
    // Cheese and dairy route, replacing the Asturias cider museum everywhere.
    'cam-pass313-064':['Queijo Serra da Estrela.jpg','Adriao','PD','Actual Serra da Estrela cheese from Portugal; product illustration, not Solar do Queijo shop','correct regional cheese, unspecified producer'],
    'cam-pass313-072':['Schlierbach Stift-4819.jpg','Isiwal','SA4','Actual Schlierbach Abbey in Austria; exterior, not the cheesemaking room','exact abbey, exterior only'],
    'cam-pass314-047':['Fontina cheese.jpg','FakirNL','SA4','Fontina cheese; Aosta-region product illustration, not inside the Fontina museum','correct cheese variety, unspecified venue'],
    // Istrian, Italian, Czech, Cypriot, Swedish and Portuguese food variety.
    'cam-pass312-062':['Oil presses.jpg','Dr Peter Tzeferis','SA4','Olive-oil presses at a Greek museum; equipment illustration, not the Istrian Olive Oil Museum in Croatia','illustrative olive press, different country'],
    'cam-pass313-058':['Bergamo - Sentierone (Balzer).jpg','Unknown photographer','PD','Historic image of the Sentierone area beside Balzer in Bergamo; not a modern cake or interior photo','historic local context, not current café interior'],
    'cam-pass315-046':['Vika Bröds fabrik.jpg','Calle Eklund / V-wolf','SA3','Actual Vika Bröd crispbread factory at Stora Skedvi, Sweden; same village craft, not necessarily the featured bakery hall','same village and bread tradition, different operator'],
    'cam-pass315-061':['Landtmann interior.jpg','Joe Ross','SA2','Actual interior of Vienna Café Landtmann','exact named café'],
    'cam-pass316-083':['Café Louvre Praha - interiér.jpg','Dobroš','SA4','Actual interior of historic Café Louvre in Prague','exact named café'],
    'cam-pass318-037':['Commandaria Mylos.jpg','Unknown early-1900s creator','PD','Historic Commandaria wine label from Cyprus; product heritage, not a photograph of the wine trail','correct wine tradition, archival label'],
    'cam-pass318-109':['Favaios.jpg','C goulao','PD','Actual village of Favaios in Portugal; local setting, not the four-cornered bread or tasting itself','exact named village, not food photo'],
    // A wildlife destination Kim could enjoy should show its real animals.
    'cam-pass314-059':['Bär Erich - Bärenwald Arbesbach.jpg','Gerlinde Mairhofer','BY4','Bear Erich actually living at Bärenwald Arbesbach sanctuary in Austria','exact named bear sanctuary and resident'],
    'cam-pass421-026':['Façade sud de la villa Cavrois (Croix) en 2023.jpg','Pierre André Leclercq','SA4','Actual south façade of Villa Cavrois in Croix, France, photographed in 2023','exact named modernist mansion']
  };
  const applied=[];
  for(const [id,[file,author,key,alt,scope]] of Object.entries(corrections)){
    const before=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!before?.src||!before.url){console.warn('Pass434 skipped missing photo record:',id);continue;}
    const [licence,license_url]=licences[key];
    if(!licence)throw Error('Unknown Pass434 licence '+key);
    const encoded=encodeURIComponent(file);
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...before,
      src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encoded+'?width=960',
      url:'https://commons.wikimedia.org/wiki/File:'+encoded,
      alt,credit:author+' · '+licence+' · '+scope,license_url,
      subjectCheckNeeded:false,
      representativeForDifferentPlace:!scope.startsWith('exact'),
      fallbackSrc:before.src,fallbackUrl:before.url,
      fallbackAlt:'ILLUSTRATIVE FALLBACK ONLY — earlier related photo, not this named experience: '+(before.alt||'related subject'),
      fallbackCredit:'ILLUSTRATIVE ONLY — not the named location. Earlier source: '+(before.credit||before.url)};
    applied.push(id);
  }
  window.__kymPass434CorrectedPhotos=applied;
})();

/* PASS435: broad follow-up replacing reused off-topic photographs.
   Source pages, depicted subjects, photographer credits and licences were
   checked individually. For a different venue/region the alt and credit do
   not claim the picture was taken at the destination. */
(function(){
  const licences={
    BY4:['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
    BY3:['CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'],
    BY2:['CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
    SA4:['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
    SA3:['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
    SA2:['CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/'],
    CC0:['CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
    PD:['Public domain','https://creativecommons.org/publicdomain/mark/1.0/']
  };
  const corrections={
    // Farms, newborn lambs and gentle animal visits, not Wimpole ewe everywhere.
    'cam-pass313-025':['Baby Lamb.jpg','Barbara Walsh','BY2','Young lamb; illustration of farm animals, not Steim Gard in Norway','illustrative lamb, unverified farm'],
    'cam-pass314-021':['New-born lamb - geograph.org.uk - 4743682.jpg','Anthony O’Neil','SA2','Actual newborn lamb photographed in Britain; illustrative lamb, not a Loch Lomond operator','same animal experience, different farm'],
    'cam-pass421-001':['Røjlegården farm in Torup - Denmark.jpg','Øyvind Holmstad','SA4','Farm buildings in Torup, Denmark; illustrative Danish farm, not Tothaven','same country, different farm'],
    'cam-pass421-002':['Røjlegården farm in Torup - Denmark.jpg','Øyvind Holmstad','SA4','Farm buildings in Torup, Denmark; illustrative setting, not the Nørregaarden picnic farm','same country, different farm'],
    'cam-pass422-059':['Goat milking parlor.jpg','Steven Walling','SA4','Small goat dairy milking parlour; illustrates the activity, not Līcīši in Latvia','same dairy activity, different venue'],
    // Correct animal species and actual estates, not Petworth deer everywhere.
    'cam-pass313-024':['Killary Harbour, a goat on the north shore - geograph.org.uk - 505436.jpg','Keith Salvesen','SA2','Goat by Killary Harbour, Ireland; goat illustration, not Fladmark Farm in Norway','same species, different country'],
    'cam-pass314-024':['Alpaca farm - geograph.org.uk - 5104581.jpg','Bill Harrison','SA2','Alpacas at a British farm; illustrates the species, not Bowbridge Alpacas in Fife','same species, different farm'],
    'cam-pass316-080':['Alpacas in the Alps.jpg','Spacr1','SA4','Alpacas in the Alps; species illustration, not the Czech Canada operator','same species, different region'],
    'cam-pass316-081':['Jacob ewe nursing a lamb.jpg','Brooke','BY2','Jacob sheep nursing a lamb; farm-animal illustration, not Ctiboř in Czechia','same animal type, different farm'],
    'cam-pass317-022':['Husky puppies 02.jpg','RamaGaspar','SA4','Husky puppies photographed elsewhere; puppy illustration, not Paasiku farm in Estonia','correct puppy species, different place'],
    'cam-pass317-062':['Bistrampolis Manor 25.jpg','Scotch Mist','SA4','Actual Bistrampolis Manor in Lithuania; exterior, not its animal enclosures','exact named estate, exterior'],
    'cam-pass318-026':['Cypriot Donkeys (31636597094).jpg','Amanda Slater','SA2','Cypriot donkeys on the Karpaz peninsula; animal illustration, not Petrides family farm','same country and animal type, different farm'],
    // Cakes and chocolate, not the Antica Norba Italian chocolate museum.
    'cam-pass315-016':['Gram Slot 2016 b.jpg','Hjart','SA4','Actual Gram Castle (Gram Slot), Denmark, photographed from the south; not a cake-buffet photo','exact named estate, exterior'],
    'cam-pass315-044':['Taxinge slott, interiör, 2019a.jpg','Holger.Ellgaard','SA4','Actual interior of Taxinge Castle, Sweden; not its cakes or buffet','exact named castle, interior'],
    'cam-pass317-029':['Kalev chocolates.jpg','Liilia Moroz','CC0','Actual Kalev-brand Estonian dark chocolates; regional chocolate product, not the Tallinn maker visit itself','correct Estonian brand, venue not shown'],
    // WWII and underground history, not the Caen main building everywhere.
    'cam-pass314-067':['Mémorial de Caen, bunker souterrain du Général Richter - vue général.jpg','La Chapellois','SA4','Actual underground bunker of General Richter at the Caen Memorial, France','exact named bunker exhibit'],
    'cam-pass314-086':['Žaņa Lipkes memoriāls.jpg','Ansis Starks','SA4','Actual Žanis Lipke Memorial museum building at Ķīpsala in Riga, Latvia','exact named memorial building'],
    'cam-pass315-099':['Bunker (Kókkino Chorió) - 3.jpg','Benoît Prieur','CC0','Actual WWII bunker at Kókkino Chorió in Crete; regional bunker illustration, not Platanias','same island, different bunker'],
    'cam-pass315-100':['Bunker (Kókkino Chorió).jpg','Benoît Prieur','CC0','Actual rock-cut bunker at Kókkino Chorió, Crete','exact named village bunker'],
    'cam-pass316-014':['Wolfsschlucht 1, Bunker of Hitler in Ardennes, Brûly-de-Pesche, near Couvin, Belgium.jpg','Stefan Kühn','SA3','Actual Wolfsschlucht I WWII bunker at Brûly-de-Pesche, Belgium','exact named bunker site'],
    'cam-pass316-059':['Kraków ul. Wita Stwosza 12 Muzeum Armii Krajowej wnętrze.jpg','Januszk57','SA4','Actual interior of the Home Army Museum in Kraków, Poland','exact named museum interior'],
    'cam-pass317-097':['Monte Cassino - the Polish War Cemetery.JPG','Pilecka','BY3','Actual Polish War Cemetery at Monte Cassino, Italy, seen from the abbey','exact named memorial'],
    // Other museums, craft heritage and immersive art: named place or transparent context.
    'cam-pass315-096':['Basilica Brezje.jpg','Urharec','SA3','Actual Basilica in Brezje, Slovenia, near the nativity museum; not the museum exhibit','exact town and basilica, not museum room'],
    'cam-pass316-025':['Westerpark westergasfabriek.jpg','Arch (attributed)','PD','Historic Westergasfabriek complex in Amsterdam; local area context, not the immersive art installation','same district, historic complex'],
    'cam-pass316-039':['Menerbes Village.jpg','Marc Gimpel','SA3','Actual hill village of Ménerbes in Provence; local setting, not the corkscrew museum exhibit','exact named village, not museum'],
    // Real strawberries and markets, rather than an Altes Land orchard for all.
    'cam-pass312-049':['Olive harvesting.jpg','Ferdaousrez','SA4','Traditional Mediterranean olive harvest; task illustration, not O-Med in Andalusia','same craft, different producer'],
    'cam-pass313-015':['Strawberries Pick Your Own.jpg','Beerenberg Family Photos (author unspecified)','SA4','Pick-your-own strawberry activity; illustrative fruit picking, not Gaardens Grønt in Denmark','same activity, different farm'],
    'cam-pass313-016':['Apple varieties.jpg','Frankie Fouganthin','BY4','Different apple varieties displayed in Stockholm, Sweden; illustrative seasonal fruit, not Egeskovgaard','same fruit, different country'],
    'cam-pass314-006':['Raspberry farm.jpg','Andrew MacKinnon','SA2','Raspberry bushes on a farm in Canada; crop illustration, not Nordre Ramberg in Norway','same crop, different country'],
    'cam-pass314-011':['Apple varieties.jpg','Frankie Fouganthin','BY4','Apple varieties in Stockholm, Sweden; fruit illustration, not Lolle Fruit Farm in Denmark','same fruit, different country'],
    'cam-pass316-001':['Flea market at Place du Jeu de Balle, Brussels, 2024.jpg','DimiTalen','CC0','Actual flea market on Place du Jeu de Balle in Brussels in 2024','exact named flea market'],
    // Harvest culture, not the Zielona Góra grape parade on every question.
    'cam-pass312-014':['Witzenhäuser Kirschenkönigin 2026 Leonie Schneider mit den Kirschenprinzessinnen Maria Kumari Burhenne und Hayat El-Lahib.jpg','Barbara Arand','SA4','Witzenhausen 2026 cherry queen and princesses; local cherry tradition, not a 2030s festival programme','exact cherry-festival tradition, 2026 archival portrait'],
    'cam-pass312-046':['Acetaia Modena.JPG','Chapeau.judicael','SA3','Actual barrels aging traditional balsamic vinegar in a Modena acetaia','exact town and traditional production, producer unspecified'],
    'cam-pass313-028':['Äppeltavlan i Kivik 2014.jpg','Jorchr','SA4','Actual giant apple-art display in Kivik, Sweden, in 2014','exact apple-art tradition, archival event'],
    'cam-pass313-029':['Apple varieties.jpg','Frankie Fouganthin','BY4','Swedish apple varieties; local produce illustration, not the Dalarna harvest festival','same country and harvest topic, different town'],
    'cam-pass315-105':['Pijaca u Futogu.JPG','Micki','SA3','Actual produce market in Futog, Serbia; local food context, not the cabbage festival itself','exact town market, festival not shown'],
    // Specialty farms and rare-breed sheep.
    'cam-pass314-033':['Sunflowers in field.jpg','Jon Sullivan','PD','Field of sunflowers; flower-picking illustration, not Porth Farm in Wales','same flowers, different location'],
    'cam-pass317-064':['Ilzenbergas manor 2018.jpg','Zidikai1','SA4','Actual Ilzenberg Manor in Lithuania; estate exterior, not its farm animals','exact named manor, exterior'],
    'cam-pass422-002':['Valais Blacknose Sheep.jpg','alex.ch','SA2','Valais Blacknose sheep; breed illustration, not Dyrehaven Engholm in Denmark','correct rare-breed sheep, different farm'],
    // Cooking and tasting demonstrations, replacing an unrelated Swiss dairy.
    'cam-pass313-060':['Escanciador de sidra asturiana.jpg','Amasuela','BY4','Traditional Asturian cider pouring apparatus; regional cider illustration, not Sidra Castañón cellar','correct region and tradition, different venue'],
    'cam-pass315-053':['Karjalanpiirakka (Karelian pies).jpg','Armineaghayan','SA4','Genuine Karelian pies; Finnish food illustration, not a particular cooking class','correct traditional recipe, unverified class'],
    'cam-pass315-064':['20261107 151150 Welsh cakes getting made in Cardiff Market (Cardiff Bakestones).jpg','Bearas','SA4','Actual Welsh cakes being cooked at Cardiff Market; same city and food, not the chapel class','same city and recipe, different class'],
    'cam-pass317-063':['Salos manor.jpg','Juste','SA3','Actual Salos Manor in Lithuania; exterior, not the unusual carrot-chocolate workshop','exact named manor, exterior'],
    'cam-pass318-035':['Agros (Cyprus).jpg','Abaris','SA3','Actual mountain village of Agros, Cyprus; site context, not the rose-distilling equipment','exact town, workshop not shown'],
    'cam-pass318-041':['Grilled haloumi cheese in Cyprus.JPG','Anatoliy Smaga','SA4','Halloumi being served in the Troodos Mountains, Cyprus; product example, not the Pachna demonstration','same Cypriot cheese, different village'],
    // Actual traditional farm museums, and cork-oak landscape.
    'cam-pass313-067':['Mature Cork Oak.jpg','Smartse','SA3','Mature cork oak in a plantation south of Lisbon; craft landscape, not Coruche Cork Observatory','same Portuguese cork industry, different locality'],
    'cam-pass317-028':['Alpaca farm - geograph.org.uk - 5104581.jpg','Bill Harrison','SA2','Alpacas at a British farm; animal illustration, not Wile farm or its wool workshop','correct animal, different operator'],
    'cam-pass421-010':['Røjlegården farm in Torup - Denmark.jpg','Øyvind Holmstad','SA4','Historic Danish farm buildings in Torup; farmhouse illustration, not Amager Dutch Farms','same country and setting, different venue'],
    'cam-pass421-012':['Mihkli Farm Museum 2009.JPG','Ivo Kruusamägi','SA3','Actual courtyard of Mihkli Farm Museum on Saaremaa Island, Estonia','exact named farm museum'],
    'cam-pass422-015':['Glud Museum.jpg','Nico-dk / Nils Jepsen','SA3','Actual Glud open-air farm museum, Denmark','exact named museum'],
    'cam-pass422-019':['Røjlegården farm in Torup - Denmark.jpg','Øyvind Holmstad','SA4','Danish farm buildings at Torup; illustrative rural architecture, not Kringsminde Farm Museum','same country, different farmhouse'],
    // Correct animal subjects, not a Fota red panda on unrelated farms.
    'cam-pass313-030':['Brown bear (Ursus arctos), Viiksimo, Kainuu region, Finland (42863701371).jpg','Frank Vassen','BY2','Wild brown bear actually photographed in the Kainuu region of Finland; not confirmed to be the Boreal Wildlife Centre hide','correct species and Finnish region, location unverified'],
    'cam-pass313-045':['New-born lamb - geograph.org.uk - 4743682.jpg','Anthony O’Neil','SA2','Actual newborn lamb; spring farm illustration, not Killary Sheep Farm in Ireland','same animal experience, different farm'],
    'cam-pass314-037':['Baby Lamb.jpg','Barbara Walsh','BY2','Baby lamb; animal illustration, not Leahy’s Open Farm or its chocolate-making area','same type of farm animal, different venue'],
    'cam-pass314-038':['Alpacas in the Alps.jpg','Spacr1','SA4','Alpacas photographed in the Alps; species illustration, not Andean Alpacas in Ireland','correct alpacas, different country'],
    'cam-pass314-040':['Killary Harbour, a goat on the north shore - geograph.org.uk - 505436.jpg','Keith Salvesen','SA2','Goat on Ireland’s Killary Harbour shore; same species and country, not Cléire Goats on Cape Clear','same animal and country, different operator'],
    'cam-pass421-028':['Jacob ewe nursing a lamb.jpg','Brooke','BY2','A ewe nursing her lamb; farm-animal illustration, not Cantref farm or pony walks in Wales','correct farm-animal topic, different place'],
    // Distinguish named nuclear shelters and museums from REGAN Vest.
    'cam-pass316-070':['Kryt Folimanka vrata-2 (01).jpg','Alena Pokorná','SA4','Actual entrance to Folimanka civil-defence shelter in Prague','exact named nuclear shelter entrance'],
    'cam-pass317-052':['Atominis bunkeris. Įėjimas.JPG','Vilensija','SA3','Actual entrance of the Atomic Bunker museum in Kaunas, Lithuania','exact named museum entrance'],
    'cam-pass317-053':['Atominis bunkeris. Įėjimas.JPG','Vilensija','SA3','Actual entrance of the Atomic Bunker in Kaunas; escape-room context, not a photograph of the puzzle','exact named bunker, activity not pictured']
  };
  const applied=[];
  for(const [id,[file,author,key,alt,scope]] of Object.entries(corrections)){
    const previous=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!previous?.src||!previous.url){console.warn('Pass435 missing mapped card:',id);continue;}
    const license=licences[key];if(!license)throw Error('Unknown licence '+key);
    const encoded=encodeURIComponent(file);
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...previous,
      src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encoded+'?width=960',
      url:'https://commons.wikimedia.org/wiki/File:'+encoded,
      alt,credit:author+' · '+license[0]+' · '+scope,license_url:license[1],
      subjectCheckNeeded:false,representativeForDifferentPlace:!scope.startsWith('exact'),
      fallbackSrc:previous.src,fallbackUrl:previous.url,
      fallbackAlt:'ILLUSTRATIVE FALLBACK ONLY — earlier photo, not the named experience: '+(previous.alt||'related subject'),
      fallbackCredit:'ILLUSTRATIVE ONLY — not the named experience. Earlier photo: '+(previous.credit||previous.url)};
    applied.push(id);
  }
  window.__kymPass435CorrectedPhotos=applied;
})();
