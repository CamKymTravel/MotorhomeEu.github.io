/* Pass426: explicitly labelled related-subject images, never a false picture of the named site. */
(function(){
  const donors={
  "cam-pass421-004": "KY-0282",
  "cam-pass422-009": "KY-0584",
  "cam-pass422-010": "KY-0436",
  "cam-pass422-011": "KY-0293",
  "cam-pass422-013": "KY-0582",
  "cam-pass422-014": "KY-0138",
  "cam-pass422-027": "KY-0229",
  "cam-pass422-035": "KY-0724",
  "cam-pass422-041": "KY-0705",
  "cam-pass422-042": "cam-pass313-009",
  "cam-pass422-043": "KY-0785",
  "cam-pass422-045": "cam-pass314-097",
  "cam-pass422-050": "KY-1216",
  "cam-pass422-051": "cam-pass318-100",
  "cam-pass422-054": "KY-0737",
  "cam-pass314-073": "cam-pass318-100",
  "cam-pass318-023": "cam-pass317-019",
  "cam-pass421-006": "KY-0124",
  "cam-pass421-013": "KY-0782",
  "cam-pass421-014": "KY-1191",
  "cam-pass421-022": "KY-0954",
  "cam-pass421-023": "KY-0550",
  "cam-pass421-027": "KY-0203",
  "cam-pass422-006": "KY-0293",
  "cam-pass422-017": "KY-0737",
  "cam-pass422-023": "cam-pass313-020",
  "cam-pass422-030": "KY-0875",
  "cam-pass422-039": "KY-0782",
  "cam-pass422-040": "KY-1191",
  "cam-pass422-044": "KY-0875",
  "cam-pass422-048": "KY-0229",
  "cam-pass422-055": "KY-1295",
  "cam-pass422-061": "KY-1277",
  "cam-pass422-064": "KY-0951",
  "cam-pass422-068": "KY-0687",
  "cam-pass422-072": "cam-pass421-026",
  "cam-pass422-073": "KY-0368",
  "cam-pass422-075": "KY-0954",
  "cam-pass422-076": "KY-0282",
  "cam-pass422-078": "KY-1063",
  "cam-pass422-080": "KY-0229",
  "cam-pass422-081": "KY-0200",
  "cam-pass422-082": "KY-0617"
};
  const details=new Map(DATA.map(q=>[q.id,q]));
  for(const [id,donorId] of Object.entries(donors)){
    const donor=PASS112_ONLINE_PHOTO_PREVIEW[donorId];
    if(!donor||!donor.src||!donor.url){console.warn('Missing illustrative photo donor',id,donorId);continue;}
    const donorTitle=details.get(donorId)?.title||donorId;
    const targetTitle=details.get(id)?.title||id;
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...donor,alt:'ILLUSTRATIVE PHOTO of related subject — '+donorTitle+'. Not a photo of '+targetTitle+'. '+(donor.alt||''),credit:'ILLUSTRATIVE, NOT THE ACTUAL ATTRACTION — original image associated with '+donorTitle+'. '+(donor.credit||'Check image source and licence.'),representativeForDifferentPlace:true,subjectCheckNeeded:true};
  }
  const refresh=()=>{const explore=document.getElementById('explore'),tab=document.getElementById('tExplore');if(explore&&!explore.classList.contains('hidden')&&tab)tab.click();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
})();

/* Exact-location Commons photos; if a new URL fails, use the prior verified illustrative photo. */
(function(){
  const exact={
  "cam-pass421-004": [
    "Trapholt.jpg",
    "Peter Leth",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/",
    "Actual Trapholt art museum entrance in Kolding"
  ],
  "cam-pass422-009": [
    "Cold War Museum Stevnsfort.jpg",
    "Stig Nygaard",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/",
    "Actual underground tunnel at Stevnsfort Cold War Museum"
  ],
  "cam-pass422-010": [
    "Randers regnskov.jpg",
    "Nils Jepsen / Nico-dk",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual tropical rainforest zoo domes at Randers Regnskov"
  ],
  "cam-pass422-013": [
    "Tirpitz Museum exterior 01.jpg",
    "Sintakso",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/",
    "Actual Tirpitz museum exterior in the Blåvand dunes"
  ],
  "cam-pass422-014": [
    "Brown bear (Ursus arctos arctos) smiling.jpg",
    "Malene Thyssen",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual brown bear at Skandinavisk Dyrepark on Djursland"
  ],
  "cam-pass422-035": [
    "Vladimir sapozhnini manguasjad Tartu Manguasjamuuseumis.jpg",
    "Maiemaie",
    "CC0 1.0",
    "https://creativecommons.org/publicdomain/zero/1.0/",
    "Actual toys from the Tartu Toy Museum collection"
  ],
  "cam-pass422-041": [
    "Kihnu muuseum.jpg",
    "Mona-Mia",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual Kihnu Museum building on Kihnu Island"
  ],
  "cam-pass422-042": [
    "Ahhaa Tartu web-1002 01.jpg",
    "Märt Kose",
    "CC BY 4.0",
    "https://creativecommons.org/licenses/by/4.0/",
    "Actual illusions exhibit at AHHAA Science Centre in Tartu"
  ],
  "cam-pass422-043": [
    "Varbuse postijaama hooned 2013-08.jpg",
    "Vaido Otsar",
    "CC BY-SA 3.0 EE",
    "https://creativecommons.org/licenses/by-sa/3.0/ee/",
    "Actual Varbuse historic post station at the Estonian Road Museum"
  ],
  "cam-pass314-073": [
    "Pumping engine Cruquius.jpg",
    "Caspar Ruhe",
    "CC BY-SA 2.5",
    "https://creativecommons.org/licenses/by-sa/2.5/",
    "Actual steam pumping engine inside Cruquius Museum"
  ],
  "cam-pass421-027": [
    "Cremona - Museo del violino - sala espositiva.JPG",
    "Monica Rondoni",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/",
    "Actual violin collection gallery in Cremona Museo del Violino"
  ],
  "cam-pass422-068": [
    "Wadköping May 2014 02.jpg",
    "Arild Vågen",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual historic wooden street at Wadköping open-air town, Örebro"
  ]
};
  for(const [id,[file,author,licence,licenceUrl,alt]] of Object.entries(exact)){
    const previous=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!previous?.src)continue;
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...previous,src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=960',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),alt,credit:author+' · '+licence+' · actual named location · via Wikimedia Commons',license_url:licenceUrl,representativeForDifferentPlace:false,subjectCheckNeeded:false,fallbackSrc:previous.src,fallbackUrl:previous.url,fallbackAlt:previous.alt,fallbackCredit:previous.credit};
  }
})();
