/* PASS429: two truthful, keeper-encounter otter photos; no original photos modified. */
(function(){
  const specs={
  "cam-pass318-048": {
    "filename": "Asian short-clawed otter - Edinburgh Zoo 2007-04-01.jpg",
    "credit": "Scottmliddell · CC BY 3.0 · actual Edinburgh Zoo otter, historic 2007 photo (not today’s individuals)",
    "licence": "https://creativecommons.org/licenses/by/3.0/",
    "alt": "Asian short-clawed otter photographed at the actual Edinburgh Zoo in 2007; historic animal photo, not the current keeper session",
    "representativeForDifferentPlace": false
  },
  "cam-pass422-077": {
    "filename": "Asian small-clawed otters (51396753053).jpg",
    "credit": "ILLUSTRATIVE SAME SPECIES — Australia Zoo, NOT Scarborough · Paul Balfe · CC BY 2.0",
    "licence": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Illustrative Asian small-clawed otters at Australia Zoo; not Birch and Willow at SEA LIFE Scarborough",
    "representativeForDifferentPlace": true
  }
};
  const fallbackFile='Asian small-clawed otter 01.jpg';
  const commons=(file)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=960';
  const page=(file)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);
  for(const [id,p] of Object.entries(specs)){
    if(!PASS112_ONLINE_PHOTO_PREVIEW[id])console.warn('No earlier photo map for '+id);
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...PASS112_ONLINE_PHOTO_PREVIEW[id],src:commons(p.filename),url:page(p.filename),alt:p.alt,credit:p.credit,license_url:p.licence,representativeForDifferentPlace:p.representativeForDifferentPlace,subjectCheckNeeded:p.representativeForDifferentPlace,fallbackSrc:commons(fallbackFile),fallbackUrl:page(fallbackFile),fallbackAlt:'Illustrative Asian small-clawed otter photographed at Melbourne Zoo, not at the named UK encounter',fallbackCredit:'ILLUSTRATIVE SAME SPECIES — Melbourne Zoo, NOT the named venue · SuperJew · CC BY-SA 4.0'};
  }
})();
