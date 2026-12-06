/* Pass427: ten verified exact-place Commons photos, retaining tested related-subject fallbacks. */
(function(){
  const exact={
  "cam-pass422-048": [
    "Female osprey with chicks, Cors Dyfi nature reserve.jpg",
    "Celuici",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/",
    "Female osprey with chicks at Cors Dyfi Nature Reserve, the location of Dyfi Wildlife Centre"
  ],
  "cam-pass422-054": [
    "Welsh National Wool Museum.jpg",
    "David Gearing",
    "CC BY-SA 2.0",
    "https://creativecommons.org/licenses/by-sa/2.0/",
    "Actual National Wool Museum at Dre-fach Felindre, Wales"
  ],
  "cam-pass422-055": [
    "The Narrow Gauge Railway Museum, Tywyn - geograph.org.uk - 1414903.jpg",
    "Roger Cornfoot",
    "CC BY-SA 2.0",
    "https://creativecommons.org/licenses/by-sa/2.0/",
    "Actual Narrow Gauge Railway Museum at Tywyn, Wales"
  ],
  "cam-pass422-056": [
    "XM833.jpg",
    "Mike Burdett",
    "CC BY-SA 2.0",
    "https://creativecommons.org/licenses/by-sa/2.0/",
    "Westland Wessex helicopter on display at South Wales Aviation Museum"
  ],
  "cam-pass422-061": [
    "Medininku pilis 2012.jpg",
    "Kontis Šatūnas",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual reconstructed Medininkai Castle in Lithuania"
  ],
  "cam-pass422-074": [
    "Jardin botanique Val Rahmeh-Menton.jpg",
    "Agnès Iatzoura / Muséum national d’histoire naturelle",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/",
    "Actual Jardin botanique du Val Rahmeh in Menton, France"
  ],
  "cam-pass422-075": [
    "Musee Fernand Leger.jpg",
    "Hans G. Oberlack",
    "CC BY-SA 3.0",
    "https://creativecommons.org/licenses/by-sa/3.0/",
    "Actual Fernand Léger Museum in Biot, France"
  ],
  "cam-pass422-076": [
    "Franciscaines de Deauville.jpg",
    "Derbrauni",
    "CC BY 4.0",
    "https://creativecommons.org/licenses/by/4.0/",
    "Actual Les Franciscaines art centre in Deauville, France"
  ],
  "cam-pass422-078": [
    "Museo della carta e della filigrana-1.jpg",
    "Raganella59",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/",
    "Actual Paper and Watermark Museum in Fabriano, Italy"
  ],
  "cam-pass422-080": [
    "Adlerwarte Berlebeck Weisskopfseeadler.jpg",
    "Janericloebe",
    "Public domain",
    "https://creativecommons.org/publicdomain/mark/1.0/",
    "Actual bald eagle at Adlerwarte Berlebeck birds-of-prey centre, Germany"
  ]
};
  for(const [id,[file,author,licence,licenceUrl,alt]] of Object.entries(exact)){
    const previous=PASS112_ONLINE_PHOTO_PREVIEW[id];
    if(!previous?.src){console.warn('Missing previous photo for',id);continue;}
    PASS112_ONLINE_PHOTO_PREVIEW[id]={...previous,src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=960',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),alt,credit:author+' · '+licence+' · actual named location · via Wikimedia Commons',license_url:licenceUrl,representativeForDifferentPlace:false,subjectCheckNeeded:false,fallbackSrc:previous.src,fallbackUrl:previous.url,fallbackAlt:previous.alt,fallbackCredit:previous.credit};
  }
})();
