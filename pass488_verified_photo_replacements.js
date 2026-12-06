/* Pass488: actual verified image replacements. Existing votes, routes,
   questions, review decisions and backup schemas are not altered.
   These Wikimedia Commons photos depict the stated subjects; where the
   venue/event itself is not shown, the alt text says so explicitly. */
(function () {
  'use strict';
  if (typeof PASS112_ONLINE_PHOTO_PREVIEW === 'undefined') return;
  const updated = {
    'KY-0254': {
      src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Lipizzaner_Horse.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Lipizzaner_Horse.jpg',
      alt: 'Lipizzaner horse and rider at Lipica Stud Farm, Slovenia. This shows the famous horses, not a verified Horse Day celebration.',
      credit: 'Hank Miller · CC BY-SA 3.0 · Wikimedia Commons; horse and rider at Lipica, event-specific date unverified',
      license_url: 'https://creativecommons.org/licenses/by-sa/3.0/',
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lipizzaner_Horse.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Lipizzaner_Horse.jpg',
      fallbackAlt: 'Fallback delivery of Lipizzaner horse and rider at Lipica Stud Farm, not a specific Horse Day ceremony.',
      fallbackCredit: 'Hank Miller · CC BY-SA 3.0 · Wikimedia Commons'
    },
    'KY-0395': {
      src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Muskox.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Muskox.jpg',
      alt: 'Wild musk oxen in the Dovrefjell mountains of Norway; representative of a guided safari sighting.',
      credit: 'Sondrekv · Public domain · Wikimedia Commons; wild musk oxen in Dovrefjell, not a named safari group',
      license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Muskox.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Muskox.jpg',
      fallbackAlt: 'Fallback delivery of wild musk oxen at Dovrefjell, Norway.',
      fallbackCredit: 'Sondrekv · Public domain · Wikimedia Commons'
    },
    'KY-0977': {
      src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Livno_wild_horses_%283%29.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Livno_wild_horses_(3).jpg',
      alt: 'Free-roaming horses near Livno, Bosnia and Herzegovina; the photo does not claim to show the particular guided tour.',
      credit: 'Brian Eager · CC BY 2.0 · Wikimedia Commons; actual free-roaming Livno horses, tour not identified',
      license_url: 'https://creativecommons.org/licenses/by/2.0/',
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Livno_wild_horses_%283%29.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Livno_wild_horses_(3).jpg',
      fallbackAlt: 'Fallback delivery of free-roaming horses at Livno, Bosnia and Herzegovina.',
      fallbackCredit: 'Brian Eager · CC BY 2.0 · Wikimedia Commons'
    },
    'cam-pass315-097': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ita_Rina_-_Das_Lied_der_Schwarzen_Berge_%281933%29_%2851394741356%29.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Ita_Rina_-_Das_Lied_der_Schwarzen_Berge_(1933)_(51394741356).jpg',
      alt: 'Historical 1933 film still of Slovenian actress Ita Rina, the subject of the Divača museum; not a photograph of the museum building.',
      credit: 'Anonymous · 1933 film still · Public domain · Wikimedia Commons; depicts Ita Rina, not museum interior',
      license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Ita_Rina_-_Das_Lied_der_Schwarzen_Berge_%281933%29_%2851394741356%29.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Ita_Rina_-_Das_Lied_der_Schwarzen_Berge_(1933)_(51394741356).jpg',
      fallbackAlt: 'Fallback delivery of a historical film still showing actress Ita Rina, not the Divača museum itself.',
      fallbackCredit: 'Anonymous · 1933 film still · Public domain · Wikimedia Commons'
    }
  };
  for (const [id, fields] of Object.entries(updated)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass490: real, source-checked photographs in place of three
     unrelated or only indirectly illustrative primary assignments.
     The displaced image is kept as a clearly described offline-safe
     alternate CDN route; no votes, page layout or card text changes. */
  const verified490 = {
    'cam-pass315-076': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Concurs_de_Tarragona_2022_%2852400646532%29.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Concurs_de_Tarragona_2022_(52400646532).jpg',
      alt: 'Actual human tower by Castellers de la Vila de Gràcia at the 2022 Concurs de Castells in Tarragona; this is a past edition, not a future event.',
      credit: 'Lídia / Castellers d\'Esplugues · CC BY 2.0 · Wikimedia Commons · real Tarragona competition, 1 October 2022',
      license_url: 'https://creativecommons.org/licenses/by/2.0/',
      representativeForDifferentPlace: false,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/6_Level_Human_tower.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:6_Level_Human_tower.jpg',
      fallbackAlt: 'Illustrative fallback: Catalan human tower at an unspecified performance, not the Tarragona competition.',
      fallbackCredit: 'Roger Bellver · CC BY-SA 4.0 · Wikimedia Commons · illustrative fallback',
      lastPhotoUpgradePass: 490
    },
    'cam-pass420-007': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Den_Bl%C3%A5_Planet.JPG?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet.JPG',
      alt: 'Actual Den Blå Planet national aquarium building at Kastrup, Copenhagen; the sea-otter feeding and rescued otters are not shown.',
      credit: 'Orf3us · Public domain · Wikimedia Commons · actual Copenhagen aquarium building, not an otter-feeding photograph',
      license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Man%20feeding%20sea%20otter%20%40%20Ocean%C3%A1rio%20de%20Lisboa.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Man%20feeding%20sea%20otter%20%40%20Ocean%C3%A1rio%20de%20Lisboa.jpg',
      fallbackAlt: 'Illustrative fallback: sea-otter feeding at Oceanário de Lisboa, Portugal; not the Copenhagen aquarium.',
      fallbackCredit: 'David Sim · CC BY 2.0 · Wikimedia Commons · different aquarium in Lisbon',
      lastPhotoUpgradePass: 490
    },
    'cam-pass315-092': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Slovesnost_ob_vstopu_Slovenije_v_polnopravno_%C4%8Dlanstvo_Evropske_vesoljske_agencije._%2854257653282%29.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Slovesnost_ob_vstopu_Slovenije_v_polnopravno_%C4%8Dlanstvo_Evropske_vesoljske_agencije._(54257653282).jpg',
      alt: 'Real ESA membership ceremony photographed at Center Noordung in Vitanje, January 2025; shows the occasion at the venue, not the permanent museum exhibits.',
      credit: 'Boštjan Podlogar / STA · Slovenian Government Flickr upload · Public Domain Mark on Wikimedia Commons · Center Noordung event, not exhibits',
      license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Noordung_space_station.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Noordung_space_station.jpg',
      fallbackAlt: 'Illustrative fallback: Herman Potočnik Noordung’s 1929 space-station design, not the physical Vitanje museum.',
      fallbackCredit: 'Herman Potočnik Noordung · Public domain · Wikimedia Commons · historical design, not museum photograph',
      lastPhotoUpgradePass: 490
    }
  };
  for (const [id, fields] of Object.entries(verified490)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass491: five more source-verified venue photographs. Old subject
     illustrations remain available as explicitly identified fallbacks;
     the previous unrelated fallback venues for the Fontina and corkscrew
     cards are removed. No route, state, prose or vote data is touched. */
  const verified491 = {
    'cam-pass314-047': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cave_%C3%A0_Fontines_%282%29_-_Valpelline_%28Vall%C3%A9e_d%27Aoste%29.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Cave_%C3%A0_Fontines_(2)_-_Valpelline_(Vall%C3%A9e_d%27Aoste).jpg',
      alt: 'Cheese-ageing cellar at the actual Fontina Museum and visitor centre in Valpelline, Aosta Valley, photographed in 2017; not a visitor tasting.',
      credit: 'Tenam2 · CC BY-SA 4.0 · Wikimedia Commons · the actual Valpelline Fontina Museum cellar, 2017',
      license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      representativeForDifferentPlace: false,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fontina%20cheese.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Fontina%20cheese.jpg',
      fallbackAlt: 'Illustrative fallback: a Fontina cheese, not inside the Valpelline museum or a tasting.',
      fallbackCredit: 'FakirNL · CC BY-SA 4.0 · Wikimedia Commons · Fontina product, venue not shown',
      lastPhotoUpgradePass: 491
    },
    'cam-pass316-039': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Domaine_de_la_Citadelle_%C3%A0_M%C3%A9nerbes.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Domaine_de_la_Citadelle_%C3%A0_M%C3%A9nerbes.jpg',
      alt: 'Actual Domaine de la Citadelle wine estate in Ménerbes, location of the corkscrew museum, photographed in 2011; the corkscrew exhibits are not shown.',
      credit: 'Michal Osmenda · CC BY-SA 2.0 · Wikimedia Commons · actual Domaine de la Citadelle estate, not corkscrew museum exhibits, 2011',
      license_url: 'https://creativecommons.org/licenses/by-sa/2.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Menerbes%20Village.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Menerbes%20Village.jpg',
      fallbackAlt: 'Illustrative fallback: Ménerbes village, not Domaine de la Citadelle or its corkscrew collection.',
      fallbackCredit: 'Marc Gimpel · CC BY-SA 3.0 · Wikimedia Commons · nearby Ménerbes village, not the estate',
      lastPhotoUpgradePass: 491
    },
    'cam-pass422-011': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kattegatcentret_og_Stena_Scanrail%28Matthias_Schalk%29.JPG?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Kattegatcentret_og_Stena_Scanrail(Matthias_Schalk).JPG',
      alt: 'Actual Kattegatcentret aquarium exterior in Grenaa, Denmark, photographed in 2011 alongside a ferry; shark tanks and touch pools are not shown.',
      credit: 'Matthias Schalk · CC BY-SA 3.0 · Wikimedia Commons · actual Grenaa aquarium exterior, not shark feeding or touch pools',
      license_url: 'https://creativecommons.org/licenses/by-sa/3.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shark_Aquarium_Genoa_01.JPG?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Shark_Aquarium_Genoa_01.JPG',
      fallbackAlt: 'Illustrative fallback: shark at Genoa Aquarium in Italy, not Kattegatcentret in Denmark.',
      fallbackCredit: 'Superchilum · CC BY-SA 4.0 · Wikimedia Commons · Genoa aquarium, different country',
      lastPhotoUpgradePass: 491
    },
    'cam-pass313-042': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carran%2C_The_Burren_Perfumery%3B_Firmenich_%28Unternehmen%29%3B_June_2025_Republic_of_Ireland_photographs%3B_Guajakholz%2C_auch_bekannt_als_Guaiacwood%2C_ist_ein_%C3%A4therisches_%C3%96l%2C_das_aus_dem_Holz_des_Palo_Santo_Baumes_gewonnen_wird%3B_Guaiacum.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Carran%2C_The_Burren_Perfumery%3B_Firmenich_%28Unternehmen%29%3B_June_2025_Republic_of_Ireland_photographs%3B_Guajakholz%2C_auch_bekannt_als_Guaiacwood%2C_ist_ein_%C3%A4therisches_%C3%96l%2C_das_aus_dem_Holz_des_Palo_Santo_Baumes_gewonnen_wird%3B_Guaiacum.jpg',
      alt: 'Guaiacwood essential-oil material photographed at The Burren Perfumery in County Clare, Ireland, June 2025; not the hands-on fragrance workshop.',
      credit: 'Qwertzu111111 · CC BY-SA 4.0 · Wikimedia Commons · photographed at The Burren Perfumery, June 2025; workshop not shown',
      license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Flacons.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Flacons.jpg',
      fallbackAlt: 'Illustrative fallback: generic perfume bottles, not at The Burren Perfumery.',
      fallbackCredit: 'DDupard · CC BY-SA 4.0 · Wikimedia Commons · generic perfume bottles',
      lastPhotoUpgradePass: 491
    },
    'cam-pass422-077': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Centre%2C_Scarborough%2C_Yorkshire_-_geograph.org.uk_-_4115555.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Sea_Life_Centre%2C_Scarborough%2C_Yorkshire_-_geograph.org.uk_-_4115555.jpg',
      alt: 'Actual SEA LIFE Centre building in Scarborough, North Yorkshire, photographed in 2014; not a photograph of otter feeding or any private experience.',
      credit: 'Christine Matthews · CC BY-SA 2.0 · Geograph / Wikimedia Commons · actual Scarborough SEA LIFE venue, not otter encounter',
      license_url: 'https://creativecommons.org/licenses/by-sa/2.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Asian%20small-clawed%20otters%20(51396753053).jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Asian%20small-clawed%20otters%20(51396753053).jpg',
      fallbackAlt: 'Illustrative fallback: Asian small-clawed otters photographed at Australia Zoo, not SEA LIFE Scarborough.',
      fallbackCredit: 'Paul Balfe · CC BY 2.0 · Wikimedia Commons · Australia Zoo animals, not Scarborough',
      lastPhotoUpgradePass: 491
    }
  };
  for (const [id, fields] of Object.entries(verified491)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass492: photograph the named people/venue or the actual activity.
     Source pages and precise limitations are recorded in the QA bundle.
     The older illustrative photos remain as labelled alternates, except
     the wrongly captioned Murmansk oceanarium image, which is retired. */
  const verified492 = {
    'cam-pass314-087': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Old_street_signs_in_Saulkrasti_bicycle_museum.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Old_street_signs_in_Saulkrasti_bicycle_museum.jpg',
      alt: 'Real display of historical street signs photographed at Saulkrasti Bicycle Museum, Latvia, in 2015; the bicycles and five-armies collection are not shown.',
      credit: 'Modris Putns · CC BY-SA 3.0 · Wikimedia Commons · photo taken at the named Saulkrasti museum, not its bicycle exhibits',
      license_url: 'https://creativecommons.org/licenses/by-sa/3.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hungarian_WWII_military_bicycle%2C_Balassagyarmat.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Hungarian_WWII_military_bicycle%2C_Balassagyarmat.jpg',
      fallbackAlt: 'Illustrative fallback: World War II military bicycle photographed in Hungary, not in Saulkrasti museum.',
      fallbackCredit: 'Szilas · CC BY-SA 4.0 · Wikimedia Commons · different country and collection',
      lastPhotoUpgradePass: 492
    },
    'cam-pass315-038': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/S%C3%B8rmarka_Arena_02.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:S%C3%B8rmarka_Arena_02.jpg',
      alt: 'Inside the actual Sørmarka Arena in Stavanger during speed-skating races in January 2013; this is not a curling lesson or curling ice.',
      credit: 'Sk@te · CC BY 3.0 · Wikimedia Commons · actual Sørmarka Arena interior, 2013 skating event, not the advertised curling lesson',
      license_url: 'https://creativecommons.org/licenses/by/3.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Club_rink3.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Club_rink3.jpg',
      fallbackAlt: 'Illustrative fallback: indoor curling rink at a different club, not Stavanger Sørmarka Arena.',
      fallbackCredit: 'Mindblowernn · CC BY-SA 4.0 · Wikimedia Commons · different curling club',
      lastPhotoUpgradePass: 492
    },
    'cam-pass315-048': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aatu_Saastamoinen_20230801.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Aatu_Saastamoinen_20230801.jpg',
      alt: 'Aatu Saastamoinen representing the actual Kempeleen Kiri pesäpallo team during an away Superpesis match in Vimpeli, 1 August 2023; not a Kempele home fixture.',
      credit: 'Santeri Viinamäki · CC BY-SA 4.0 · Wikimedia Commons · genuine Kempeleen Kiri player photographed at an away match, not a home fixture',
      license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pes%C3%A4pallor%C3%A4pyl%C3%A4_ja_pallo.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Pes%C3%A4pallor%C3%A4pyl%C3%A4_ja_pallo.jpg',
      fallbackAlt: 'Illustrative fallback: pesäpallo glove and ball, not the named team or a match.',
      fallbackCredit: 'Santeri Viinamäki · CC BY-SA 4.0 · Wikimedia Commons · equipment, not match',
      lastPhotoUpgradePass: 492
    },
    'cam-pass315-049': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Matschfussball.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Matschfussball.jpg',
      alt: 'Real players competing in a mud-football match, photographed 6 June 2009; this is not verified as Finland’s Hyrynsalmi swamp-football event.',
      credit: 'Guthiwoody · CC BY-SA 3.0 · Wikimedia Commons · actual mud-football match, specific Finnish event not established',
      license_url: 'https://creativecommons.org/licenses/by-sa/3.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Matschfussball.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Matschfussball.jpg',
      fallbackAlt: 'Alternate delivery of the same real mud-football game; not a verified Finnish event.',
      fallbackCredit: 'Guthiwoody · CC BY-SA 3.0 · Wikimedia Commons · same genuine match',
      lastPhotoUpgradePass: 492
    },
    'cam-pass315-070': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/CardiffArmsParkMaleChoir.JPG?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:CardiffArmsParkMaleChoir.JPG',
      alt: 'Historical photograph of the actual Cardiff Arms Park Male Choir, 2008; this is the named choir, not a confirmed visitor-access rehearsal.',
      credit: 'Drlast · CC BY 3.0 · Wikimedia Commons · actual Cardiff Arms Park Male Choir, 2008',
      license_url: 'https://creativecommons.org/licenses/by/3.0/',
      representativeForDifferentPlace: false,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Treorchy_Male_Voice_Choir.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Treorchy_Male_Voice_Choir.jpg',
      fallbackAlt: 'Illustrative fallback: Treorchy Male Voice Choir, a different Welsh choir, not Cardiff Arms Park Male Choir.',
      fallbackCredit: 'FruitMonkey · CC BY-SA 3.0 · Wikimedia Commons · different choir',
      lastPhotoUpgradePass: 492
    }
  };
  for (const [id, fields] of Object.entries(verified492)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass492: replace obvious wrong-topic/wrong-country fallbacks with a
     secondary Wikimedia delivery endpoint for the card's present primary.
     This avoids displaying unrelated art, hockey, factories or museums if
     a first image endpoint fails. No primary or question text is changed. */
  const repairedFallback492 = [
    'cam-pass312-049','cam-pass312-062','cam-pass313-015',
    'cam-pass313-016','cam-pass313-030','cam-pass313-032',
    'cam-pass313-058','cam-pass313-064','cam-pass313-067',
    'cam-pass314-033','cam-pass314-036','cam-pass314-037',
    'cam-pass314-040','cam-pass314-071','cam-pass314-101',
    'cam-pass315-025','cam-pass315-026','cam-pass315-063',
    'cam-pass315-069','cam-pass315-096','cam-pass315-099',
    'cam-pass315-105','cam-pass316-025','cam-pass316-033',
    'cam-pass316-058','cam-pass316-081','cam-pass317-022',
    'cam-pass317-028','cam-pass317-029','cam-pass317-035',
    'cam-pass317-052','cam-pass317-053','cam-pass317-070',
    'cam-pass318-026','cam-pass318-030','cam-pass318-035',
    'cam-pass318-037','cam-pass318-109','cam-pass421-011',
    'cam-pass422-019'
  ];
  for (const id of repairedFallback492) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current || !current.src.includes('/Special:FilePath/')) continue;
    current.fallbackSrc = current.src.replace('/Special:FilePath/', '/Special:Redirect/file/');
    current.fallbackUrl = current.url;
    current.fallbackAlt = 'Alternate Wikimedia delivery of the same photograph. ' + current.alt;
    current.fallbackCredit = current.credit;
    current.lastFallbackRepairPass = 492;
  }

  /* Pass493: actual named Bomba House venue replaces the generic food photo.
     The building photo is NOT presented as evidence of a pie-making workshop. */
  const verified493 = {
    'cam-pass315-053': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bomban_talo_4.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Bomban_talo_4.jpg',
      alt: 'Actual Bomba House building in Nurmes, North Karelia, photographed in 2008; not a photo of the Karelian-pie baking class.',
      credit: 'Mr. Showman · Public domain (PD-self) · Wikimedia Commons · actual Bomba House, not the pie workshop',
      license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karjalanpiirakka_with_egg_butter.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Karjalanpiirakka_with_egg_butter.jpg',
      fallbackAlt: 'Illustrative fallback: Finnish Karelian pie with egg butter, not a class at Bomba House.',
      fallbackCredit: 'Olivia Fries · CC BY-SA 4.0 · Wikimedia Commons · same traditional pastry, not the named venue',
      lastPhotoUpgradePass: 493
    }
  };
  for (const [id, fields] of Object.entries(verified493)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass493: keep a real alternate delivery route for the SAME relevant
     photograph on 71 cards. Reject unrelated venue, country and event
     pictures when Wikimedia's first endpoint is temporarily unavailable. */
  const repairedFallback493 = [
    'cam-pass312-014','cam-pass312-046','cam-pass313-013',
    'cam-pass313-023','cam-pass313-028','cam-pass313-051',
    'cam-pass313-072','cam-pass314-050','cam-pass314-059',
    'cam-pass314-063','cam-pass314-064','cam-pass314-080',
    'cam-pass314-086','cam-pass314-100','cam-pass315-012',
    'cam-pass315-015','cam-pass315-016','cam-pass315-023',
    'cam-pass315-031','cam-pass315-036','cam-pass315-052',
    'cam-pass315-059','cam-pass315-060','cam-pass315-061',
    'cam-pass315-062','cam-pass315-068','cam-pass315-081',
    'cam-pass315-094','cam-pass315-100','cam-pass316-001',
    'cam-pass316-014','cam-pass316-022','cam-pass316-045',
    'cam-pass316-055','cam-pass316-059','cam-pass316-070',
    'cam-pass316-071','cam-pass316-079','cam-pass316-083',
    'cam-pass316-084','cam-pass316-100','cam-pass317-039',
    'cam-pass317-041','cam-pass317-062','cam-pass317-063',
    'cam-pass317-064','cam-pass317-097','cam-pass421-004',
    'cam-pass421-012','cam-pass421-027','cam-pass421-029',
    'cam-pass422-002','cam-pass422-007','cam-pass422-009',
    'cam-pass422-010','cam-pass422-013','cam-pass422-015',
    'cam-pass422-035','cam-pass422-038','cam-pass422-048',
    'cam-pass422-054','cam-pass422-055','cam-pass422-056',
    'cam-pass422-061','cam-pass422-068','cam-pass422-074',
    'cam-pass422-075','cam-pass422-076','cam-pass422-078',
    'cam-pass422-081','cam-pass422-082'
  ];
  for (const id of repairedFallback493) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current || !current.src.includes('/Special:FilePath/')) continue;
    current.fallbackSrc = current.src.replace('/Special:FilePath/', '/Special:Redirect/file/');
    current.fallbackUrl = current.url;
    current.fallbackAlt = 'Alternate Wikimedia delivery of the same photograph. ' + current.alt;
    current.fallbackCredit = current.credit;
    current.lastFallbackRepairPass = 493;
  }

  /* Pass494: separate the Obidos chocolate-festival picture from the
     cherry-liqueur card. The replacement is an actual chocolate exhibition
     photograph, but at the Paris Salon, not the Obidos festival. */
  const verified494 = {
    'cam-pass318-106': {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salon_Du_Chocolate_Exhibition.jpg?width=960',
      url: 'https://commons.wikimedia.org/wiki/File:Salon_Du_Chocolate_Exhibition.jpg',
      alt: 'Real chocolate exhibition at Salon du Chocolat in Paris, photographed in 2007; illustrates the festival atmosphere, NOT the Óbidos chocolate festival itself.',
      credit: 'Keven Law · CC BY-SA 2.0 · Wikimedia Commons · genuine Paris chocolate exhibition, not the Óbidos event',
      license_url: 'https://creativecommons.org/licenses/by-sa/2.0/',
      representativeForDifferentPlace: true,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Salon_Du_Chocolate_Exhibition.jpg?width=960',
      fallbackUrl: 'https://commons.wikimedia.org/wiki/File:Salon_Du_Chocolate_Exhibition.jpg',
      fallbackAlt: 'Alternate Wikimedia delivery of the same Paris chocolate-exhibition photograph, not the event at Óbidos.',
      fallbackCredit: 'Keven Law · CC BY-SA 2.0 · Wikimedia Commons · Paris chocolate exhibition',
      lastPhotoUpgradePass: 494
    }
  };
  for (const [id, fields] of Object.entries(verified494)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (current) Object.assign(current, fields);
  }

  /* Pass494: fifteen additional fallback routes that could otherwise show
     the wrong species, attraction, troupe or wetlands. Preserve real venue
     alternates and relevant Karelian pie/cheese/workshop context elsewhere. */
  const repairedFallback494 = [
    'cam-pass314-021','cam-pass314-032','cam-pass314-087',
    'cam-pass315-048','cam-pass315-070','cam-pass420-007',
    'cam-pass421-014','cam-pass422-011','cam-pass422-014',
    'cam-pass422-030','cam-pass422-039','cam-pass422-040',
    'cam-pass422-044','cam-pass422-059','cam-pass422-080'
  ];
  for (const id of repairedFallback494) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current || !current.src.includes('/Special:FilePath/')) continue;
    current.fallbackSrc = current.src.replace('/Special:FilePath/', '/Special:Redirect/file/');
    current.fallbackUrl = current.url;
    current.fallbackAlt = 'Alternate Wikimedia delivery of the same photograph. ' + current.alt;
    current.fallbackCredit = current.credit;
    current.lastFallbackRepairPass = 494;
  }

  /* Pass495: replace twelve publisher-hosted Kym primary images with
     photographer-credited, expressly reusable photographs. The honest
     captions distinguish a real venue/product/region from a specific
     event, demonstration or tour where the photo cannot establish it.
     Both image endpoints resolve to the SAME photograph; no publisher
     image is silently reintroduced as a fallback. No content/state edit. */
  const verifiedKym495 = {
    'KY-0242': {
      file: 'Kotor st. Tryphon Cathedral.jpg', author: 'Jaba1977', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Saint Tryphon Cathedral in Kotor, Montenegro, photographed in 2024; illustrates the KotorArt setting, not a concert or festival performance.',
      note: 'Kotor cathedral, not a KotorArt concert'
    },
    'KY-0282': {
      file: 'Arabia (musée du design, Helsinki).jpg', author: 'dalbera', license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Historic Finnish Arabia Fennia-series ceramic vessels photographed at the Design Museum in Helsinki; not a photograph inside the Arabia Museum.',
      note: 'real Arabia ceramics, different Helsinki museum'
    },
    'KY-0577': {
      file: 'Netherlands, Marken island clogs - wedding (left), church (center), funerals (right), late 19th century - Bata Shoe Museum - DSC00375.JPG', author: 'Daderot', license: 'CC0 1.0', licensePath: 'zero/1.0',
      alt: 'Actual traditional Marken island wooden clogs, displayed at the Bata Shoe Museum in Toronto; not a photograph of the Marken steam-powered workshop.',
      note: 'actual historic Marken clogs, displayed in Toronto'
    },
    'KY-0581': {
      file: "Cocotte en fonte émaillée Le Creuset, d'un diamètre de vingt centimètres.JPG", author: 'Jérémy-Günther-Heinz Jähnick', license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Real enamelled Le Creuset cast-iron casserole, photographed as a product; does not show the Fresnoy-le-Grand factory, outlet or a visit.',
      note: 'real Le Creuset casserole, factory visit not shown'
    },
    'KY-0602': {
      file: 'Dale fabrikker.jpg', author: 'Jan-Tore Egge', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Dale woollen factory complex in Vaksdal, Norway, photographed in 2017; the factory outlet, production floor and a tour are not shown.',
      note: 'actual Dale factory, not the outlet interior'
    },
    'KY-0669': {
      file: 'Beaune Edm Fallot.jpg', author: 'Florian Hoffmann', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Edmond Fallot mustard factory exterior on rue du Faubourg Bretonnière in Beaune, photographed in 2019; not the milling workshop.',
      note: 'actual Fallot factory, not the mustard-making tour'
    },
    'KY-0675': {
      file: 'Šokolādes fabrika "Laima". Chocolate factory "Laima" - panoramio.jpg', author: 'Guntars Mednis', license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Actual Laima chocolate factory in Riga, photographed in 2013; illustrates the chocolate brand and location, not the museum exhibits or a tasting.',
      note: 'actual Laima factory, museum interior not shown'
    },
    'KY-0801': {
      file: 'DGJ 4723 - Steel + Gold = expensive (4325330247).jpg', author: 'Dennis G. Jarvis', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'An actual gold-inlaid damascene dish purchased in Toledo, Spain; shows the local metalwork craft, not an artisan demonstrating the technique.',
      note: 'Toledo damascene product, not the workshop'
    },
    'KY-0994': {
      file: 'Vjosa, near Permet 5.jpg', author: 'Krzysztof Dudzik-Górnicki', license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Actual Vjosa River west of Përmet in southern Albania, photographed in 2010; the protected river is shown, not a commercial rafting expedition.',
      note: 'actual Vjosa river, no rafting group shown'
    },
    'KY-0999': {
      file: 'Ohrid Burek (3435408494) (3).jpg', author: 'Pero Kvrzica', license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'An actual Ohrid burek subject photographed in North Macedonia in 2009; does not document a particular bakery tasting or a guided food tour.',
      note: 'Ohrid burek subject, food tour not shown'
    },
    'KY-1096': {
      file: 'Skillingsbolle-kopi.jpg', author: 'Stat-ist-ikk', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real skillingsbolle Norwegian cinnamon bun photographed in 2025; illustrates the Bergen snack, not a specified bakery on Bryggen.',
      note: 'traditional skillingsbolle, not the named Bergen bakery'
    },
    'KY-1117': {
      file: 'Kruja Albania 2016 old bazaar.jpg', author: 'Jed Horne', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Actual historic bazaar in Krujë, Albania, photographed in 2016; shows the bazaar setting, not the particular halva or kadaif sweet-shop tasting.',
      note: 'actual Krujë bazaar, sweet shop not identified'
    }
  };
  for (const [id, item] of Object.entries(verifiedKym495)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage,
      alt: item.alt,
      credit,
      license_url: item.licensePath === 'zero/1.0'
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: /not|different|Toronto/i.test(item.note),
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit,
      lastPhotoUpgradePass: 495
    });
  }

  /* Pass496: thirteen further Kym cards leave unlicensed publisher-hosted
     images for individually sourced Wikimedia Commons photographs. Every
     caption identifies what the image really shows; an event photo taken
     in another year or a representative venue/photo is never represented
     as a documented upcoming activity. The alternate URL is the same file. */
  const verifiedKym496 = {
    'KY-0171': {
      file: 'DDay75 Rangers at Pointe du Hoc (5440272).jpg', author: 'Yvonne Najera / U.S. Army',
      license: 'Public domain (U.S. federal government work)', licensePath: 'publicdomain/mark/1.0',
      alt: 'D-Day veteran John Raaen speaking to French press at Pointe du Hoc during the 2019 Normandy D-Day 75 commemoration; a past ceremony, not the current festival programme.',
      note: 'actual 2019 Normandy D-Day anniversary ceremony', representative: false
    },
    'KY-0192': {
      file: 'A man swimming in Lake Ohrid.jpg', author: 'IvanStojmirov',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'A swimmer in the real Lake Ohrid in North Macedonia; the photograph does not identify an Ohrid Swimming Marathon competitor.',
      note: 'actual Lake Ohrid swimmer, race not documented', representative: true
    },
    'KY-0214': {
      file: 'A Nemzeti Lobogó felvonása (4).jpg', author: 'Elekes Andor',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'The Hungarian national flag being raised outside Parliament on 15 March 2019, a past celebration of the 1848 Revolution anniversary.',
      note: 'actual 15 March Hungarian national celebration in 2019', representative: false
    },
    'KY-0237': {
      file: 'HERE BE MONSTERS BY SPRAOI FROM WATERFORD -ST. PATRICK\'S DAY PARADE IN DUBLIN - 17 MARCH 2019--150327 (47413095731).jpg',
      author: 'William Murphy', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Waterford-based Spraoi street-theatre performers presenting Here Be Monsters in the 2019 Dublin St Patrick\'s Day parade; not the August Waterford Spraoi Festival.',
      note: 'actual Spraoi troupe performing in Dublin, not the Waterford festival', representative: true
    },
    'KY-0248': {
      file: 'Kadriorg (24).jpg', author: 'SofiRussia', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Light installation at the actual Valgus Kõnnib Kadriorus night-of-lights festival in Tallinn Kadriorg Park, photographed on 19 September 2013.',
      note: 'actual Kadriorg light festival in 2013', representative: false
    },
    'KY-0326': {
      file: 'Donna durante la raccolta tradizionale delle olive in sicilia a mano.jpg', author: 'MeloPalmer',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'A woman harvesting olives by hand in Sicily; this traditional harvest photograph does not depict the named olive-oil mill tour.',
      note: 'actual Sicilian hand olive harvest, not a specific mill tour', representative: true
    },
    'KY-0368': {
      file: 'Idrija-festival idrijske čipke.jpg', author: 'Jani Peternelj',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'The real Idrija Lace Festival in Slovenia, photographed on 22 June 2007; an earlier edition of the bobbin-lace festival.',
      note: 'actual Idrija lace festival in 2007', representative: false
    },
    'KY-0417': {
      file: 'Bolzano flowers 2014 I.JPG', author: 'Smiley.toerist',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Flower displays in Bolzano’s Waltherplatz, photographed in July 2014; the image does not document the spring flower festival itself.',
      note: 'real Bolzano flower displays, not the named spring festival', representative: true
    },
    'KY-0756': {
      file: 'NURI Sardine.jpg', author: 'Duffi28', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'A genuine tin of NURI sardines made by Pinhais in Portugal; product photograph, not the Pinhais cannery production line or visitor tour.',
      note: 'genuine Pinhais NURI sardine product, no factory tour', representative: true
    },
    'KY-0814': {
      file: 'Milky Way Galaxy - geograph.org.uk - 5334395.jpg', author: 'Billy McCrorie',
      license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Milky Way over Kirkconnel in Dumfries and Galloway, Scotland; nearby regional night sky, not the exact Galloway Forest Park stargazing site or guided event.',
      note: 'Dumfries and Galloway dark sky, not the forest park', representative: true
    },
    'KY-0857': {
      file: '2019-07-31-Lough Hyne-0828.jpg', author: 'Superbass',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Aerial daylight view of the real Lough Hyne in County Cork, Ireland, in 2019; does not show an after-dark kayak or bioluminescence.',
      note: 'actual Lough Hyne aerial daylight view, no night kayaking', representative: true
    },
    'KY-1075': {
      file: 'Skopje Old Bazaar 1.jpg', author: 'Kallerna',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'The historic Old Bazaar in Skopje, North Macedonia, photographed in November 2023; the specified sweet shop and kazandibi are not identified.',
      note: 'actual Skopje bazaar, not the named patisserie', representative: true
    },
    'KY-1215': {
      file: 'Guernsey 2011 066, Sausmarez Manor.jpg', author: 'Man vyi',
      license: 'Public domain (dedicated by photographer)', licensePath: 'publicdomain/mark/1.0',
      alt: 'Actual Sausmarez Manor building on Guernsey, photographed in 2011; this view does not show its subtropical gardens or a garden tour.',
      note: 'real Sausmarez Manor, not the gardens', representative: true
    }
  };
  for (const [id, item] of Object.entries(verifiedKym496)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.licensePath === 'publicdomain/mark/1.0'
        ? 'https://creativecommons.org/publicdomain/mark/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit,
      lastPhotoUpgradePass: 496
    });
  }

  /* Pass497: sixteen more previously publisher-hosted Kym pictures acquire
     individual Commons source-page, creator and reuse-licence information.
     Photos of a related location, older facility or older event are labelled
     as such, never presented as proof of a booked visit or current scene.
     Both delivery paths fetch the same photographed subject. */
  const verifiedKym497 = {
    'KY-0247': {
      file: 'St. Bartholomew Festival in Vilnius 2012 - 3.JPG', author: 'Bearas',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Actual St Bartholomew Festival in Vilnius, Lithuania, photographed on 25 August 2012; an earlier edition, not the forthcoming fair.',
      note: 'actual Vilnius St Bartholomew festival in 2012', representative: false
    },
    'KY-0249': {
      file: 'Rocca al Mare 2023 141256686.jpg', author: 'Michał Derela',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Thatched-roof craft demonstration at the actual Estonian Open Air Museum at Rocca al Mare in Tallinn in 2023; bread baking and Bread Day are not pictured.',
      note: 'actual Tallinn open-air museum craft, not the bread festival', representative: true
    },
    'KY-0288': {
      file: 'Zeehondencentrum Pieterburen, 21 Augustus 2022 - 03.jpg', author: 'OlafJanssen',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'The real seal rehabilitation centre at its older Pieterburen premises in the Netherlands in 2022; not the newer Wadden Sea World Experience Centre in Lauwersoog.',
      note: 'same seal rescue centre, older Pieterburen location', representative: true
    },
    'KY-0325': {
      file: 'Hand harvesting wine grapes in Sicily.jpg', author: 'Fabio Ingrosso',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Wine grapes being hand-harvested in Sicily in September 2009 near Porto Palo; authentic Sicilian harvest work, not the named Mount Etna family experience.',
      note: 'genuine Sicilian grape harvest, different winery from Etna', representative: true
    },
    'KY-0331': {
      file: 'Culture en meules au musée du champignon de Saumur.jpg', author: 'Sylvain Machefert',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Mushroom cultivation displays at the real Saumur Mushroom Museum in France in August 2023; a museum display, not a guided tour of the specified working farm.',
      note: 'authentic Saumur mushroom museum cultivation, not the working farm', representative: true
    },
    'KY-0332': {
      file: 'Østers Safari i Vadehavet, ud for Vadehavscenteret, Vester Vedsted - 10.jpg',
      author: 'Thomas Dahlstrøm Nielsen', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual oyster safari in the Danish Wadden Sea near Vadehavscentret at Vester Vedsted, photographed in September 2009; the specific tractor-bus transport is not verified.',
      note: 'actual Danish Wadden oyster excursion in 2009', representative: false
    },
    'KY-0337': {
      file: 'Nel chianti prima della vendemmia.jpg', author: 'Francesco Sgroi',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Grapevines in the actual Chianti wine region of Tuscany photographed before harvest in September 2009; no visitors picking grapes or named harvest tour are shown.',
      note: 'real Tuscan Chianti vines before harvest, not the picking visit', representative: true
    },
    'KY-0388': {
      file: 'Reindeer race.jpg', author: 'Harald Groven',
      license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Genuine Sámi reindeer racing at the 2009 World Championship in Tromsø, Norway; illustrates the sport, but is not a photograph of the Inari race in Finland.',
      note: 'actual reindeer racing in Tromsø, not Finland', representative: true
    },
    'KY-0392': {
      file: 'The wolverine in the wilderness (48112068898).jpg', author: 'Yrjö Jyske',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'A real wolverine photographed in the Finnish wilderness in June 2019; the specific guided photography hide and its viewing conditions are not established.',
      note: 'real Finnish wolverine, not the specific commercial hide', representative: true
    },
    'KY-0612': {
      file: 'Acetaia Modena.JPG', author: 'Chapeau.judicael',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Traditional balsamic-vinegar ageing barrels photographed inside a Modena acetaia in 2014; the named Casa Giusti visitor rooms and tasting are not shown.',
      note: 'real Modena balsamic ageing process, not the Giusti venue', representative: true
    },
    'KY-0796': {
      file: 'Highland Cow (35711645275).jpg', author: 'Caroline Legg',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'A real Highland cow photographed in Dumfriesshire, Scotland, in July 2017; not an animal from the named Kitchen Coos and Ewes farm safari.',
      note: 'Scottish Highland cow, not the named tour operator', representative: true
    },
    'KY-0851': {
      file: 'Wild Nephin Ballycroy National Park.jpg', author: 'Karie Kuiper',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Wild Nephin Ballycroy National Park in County Mayo, showing the visitor-centre grounds and Nephin Beg range in daylight; no stars or night tour are shown.',
      note: 'real Mayo Dark Sky Park location by day, not night-sky viewing', representative: true
    },
    'KY-0859': {
      file: 'Brandungshöhle bei St. Davids, Pembrokeshire.jpg', author: 'GerritR',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual sea cave near St Davids in Pembrokeshire, Wales, photographed in June 2013; no kayaking party, cave entry or tour is depicted.',
      note: 'real Pembrokeshire sea cave, not a kayaking tour', representative: true
    },
    'KY-0941': {
      file: 'Sea cave 2016-09-03 08 215.jpg', author: 'Chris Light',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual sea cave at the mouth of Dingle Harbour, County Kerry, Ireland, photographed in September 2016; illustrates Dingle Sea Safari scenery, not its boat or dolphins.',
      note: 'real Dingle Harbour sea cave, not specific Sea Safari trip', representative: true
    },
    'KY-1024': {
      file: 'Mrizi i Zanave restaurant.jpg', author: 'Arianit',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Mrizi i Zanave restaurant and farm-to-table venue in Albania, photographed in May 2023; a particular jam or cheese tasting is not documented.',
      note: 'real Mrizi i Zanave restaurant, no specific tasting', representative: true
    },
    'KY-1182': {
      file: 'Postojna (35778220676).jpg', author: 'biosynthesis24',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'A Postojna photograph catalogued by Wikimedia Commons under Hotel Jama, taken in July 2017; no Cold War spy rooms, hidden corridors or guided tour are pictured.',
      note: 'Postojna Hotel Jama category photo, not hidden spy rooms', representative: true
    }
  };
  for (const [id, item] of Object.entries(verifiedKym497)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit,
      lastPhotoUpgradePass: 497
    });
  }

  // PASS498: seventeen further individual Commons file-page licence checks.
  // Place- or experience-specific claims are only made when the file supports them.
  const verifiedKym498 = {
    'KY-0122': {
      file: 'Frutta martorana in Caltanissetta 1.jpg', author: 'Auregann',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real fruit-shaped Sicilian frutta martorana marzipan photographed in Caltanissetta in October 2024. The photograph illustrates the traditional sweet, not a specific All Souls event.',
      note: 'actual Sicilian fruit-shaped marzipan, not the named religious gathering', representative: true
    },
    'KY-0225': {
      file: 'Tartuf.JPG', author: 'Sl-Ziga',
      license: 'Public domain', licensePath: 'publicdomain/mark/1.0',
      alt: 'Actual black truffles photographed in Istria, Croatia, in July 2007. They illustrate the local truffle harvest; no truffle-hunting dog, forest walk or commercial tour is pictured.',
      note: 'genuine Istrian truffles, no dog or tour shown; creator released photograph into public domain', representative: true
    },
    'KY-0262': {
      file: 'Reindeers in Lapland (Finland) Poroja Lapissa) 02.jpg', author: 'Paasikivi',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Reindeer in Finnish Lapland photographed as part of Finnish reindeer husbandry. Illustrative of the animal; not photographed at Nuuksio Reindeer Park or its public visitor session.',
      note: 'Finnish reindeer in Lapland, not the Nuuksio visitor park', representative: true
    },
    'KY-0338': {
      file: 'Fichi dindia.jpg', author: 'Civa61',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Genuine prickly pear fruits photographed near Trapani, Sicily, in October 2016. These illustrate the Sicilian food tradition, not the Militello festival or its sweet-making stall.',
      note: 'authentic Sicilian prickly pears, festival not photographed', representative: true
    },
    'KY-0373': {
      file: 'OPERACIJA BERLIN 45 Pivka 1.JPG', author: 'AndrejS.K',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Historical battle reenactment photographed at the 2015 Military History Festival in Pivka, Slovenia. This is a real earlier festival photograph, not the scheduled vehicle display.',
      note: 'actual 2015 Pivka Military History Festival reenactment', representative: false
    },
    'KY-0386': {
      file: 'Kicksled IMG 3736 C.JPG', author: 'Anneli Salo',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Real Finnish kicksledding on frozen Lake Tuusulanjärvi in Tuusula in February 2009, alongside ice skaters. Shows the sport, not the named competitive race.',
      note: 'real Finland kicksledding, not the competition itself', representative: true
    },
    'KY-0398': {
      file: 'KnapperAlpakkaCorazon.jpg', author: 'Notnoisy',
      license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'Alpaca named Ambersun Corazon photographed for Knapper Alpakka in Norway. Illustrative of alpacas kept in Norway; neither a guided alpaca walk nor the advertised operator appears.',
      note: 'real alpaca in Norway, not the particular walking experience', representative: true
    },
    'KY-0411': {
      file: 'Sagra della castagna di Donnas 2.JPG', author: 'Patafisik',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Actual Italian chestnut festival in Donnas, Aosta Valley, celebrating the local donnasc chestnut. Illustrates a genuine chestnut festival but not the specific event in this card.',
      note: 'actual historic Italian chestnut festival, different town', representative: true
    },
    'KY-0415': {
      file: 'Lagotto Romagnolo-truffle hunting.jpg', author: 'Peterwchen',
      license: 'CC BY 4.0', licensePath: 'by/4.0',
      alt: 'Real Lagotto Romagnolo truffle-hunting dog on an expedition near Kalabaka, Greece, in October 2023. Illustrates how trained dogs search; not the Tuscany harvest fair.',
      note: 'real truffle-hunting dog in Greece, not the Italian fair', representative: true
    },
    'KY-0512': {
      file: 'Haribo Lemon & Lime-2357.jpg', author: 'Raimond Spekking',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Haribo Lemon and Lime gummy sweets photographed in Cologne by Raimond Spekking. The product illustrates the brand; the Cologne shop interior and its current stock are not shown.',
      note: 'Haribo product photographed in Cologne, not the shop', representative: true
    },
    'KY-0611': {
      file: 'Devold fabrikker.jpg', author: 'Håvard Devold',
      license: 'CC BY-SA 2.5', licensePath: 'by-sa/2.5',
      alt: 'Panoramic photograph of the real historic O. A. Devold & Sønner factory buildings in Langevåg, Møre og Romsdal, Norway, in 2002. It is not an image of the outlet shopping experience.',
      note: 'actual historic Devold factory panorama, not its outlet shop', representative: true
    },
    'KY-0614': {
      file: 'Rattenberg 2015 Juni Glasbläser 1.jpg', author: 'Bonnlander',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual glassblower demonstrating the craft during a workshop visit in Rattenberg, Tyrol, Austria, in June 2015. The photo does not establish that this is the named Kisslinger session.',
      note: 'actual Rattenberg glassblowing demonstration, specific operator not confirmed', representative: true
    },
    'KY-0701': {
      file: 'Prodejna porcelánu v Klášterci n. Ohří.jpg', author: 'Vlasta Fišrová',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'An actual Czech porcelain factory shop on Pražská Street in Klášterec nad Ohří, photographed for Wikimedia Commons. It is not a photo of the advertised Thun porcelain-factory tour.',
      note: 'real Czech porcelain factory shop, not the visitor tour', representative: true
    },
    'KY-0723': {
      file: 'Wedge of Laughing Cow spreadable cheese Original Creamy Swiss flavor.JPG',
      author: 'Dwight Burdette', license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'Actual wedge of Laughing Cow branded spreadable cheese, photographed by Dwight Burdette. Illustrates the product only, not the La Maison de La Vache qui rit museum or a tasting.',
      note: 'real Laughing Cow cheese wedge, museum not pictured', representative: true
    },
    'KY-0882': {
      file: 'Sunset sauna, Saadjärv.jpg', author: 'Tom Godber',
      license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'People heading to a sauna at the end of a pontoon at Saadjärv lake near Tartu, Estonia. The image illustrates lakeside sauna culture, not a floating sauna on the Vigala river.',
      note: 'real Estonian lake sauna, not the floating Vigala sauna trip', representative: true
    },
    'KY-0971': {
      file: 'Burek in Sarajevo.jpg', author: 'Hibasi',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual Bosnian burek pastry photographed in Sarajevo. The food is representative of the region, but the picture was not taken at the named bakery in Mostar.',
      note: 'real Bosnian burek photographed in Sarajevo, not Mostar shop', representative: true
    },
    'KY-1198': {
      file: 'Torta Settevelli.jpg', author: 'Pushok on Pixabay',
      license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'Real photograph of a layered Torta Setteveli chocolate cake, credited to Pushok and catalogued on Wikimedia Commons. It is not a cake from Pasticceria Cappello in Palermo.',
      note: 'Setteveli-style chocolate layer cake, not verified from Cappello bakery', representative: true
    }
  };
  for (const [id, item] of Object.entries(verifiedKym498)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license === 'Public domain'
        ? 'https://creativecommons.org/publicdomain/mark/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 498
    });
  }
  // Pass499: 20 additional individually licensed Commons photographs.
  // For different venues or historic dates, captions explicitly say so.
  const verifiedKym499 = {
    'KY-0051': {
      file: 'Visit of Marta Kos, European Commissioner, to Montenegro (P-070220-00-03).jpg',
      author: 'European Commission Audiovisual Service / Savo Prelevic',
      license: 'CC BY 4.0', licensePath: 'by/4.0',
      alt: 'Official photograph of Marta Kos and Montenegro president Jakov Milatović during the actual Statehood Day commemoration in Cetinje on 9 July 2026. This shows an official reception, not the public festivities.',
      note: 'genuine 2026 Statehood Day commemoration, not street festivities', representative: false
    },
    'KY-0191': {
      file: 'Birra Korça Brewery.jpg', author: 'Albinfo',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Actual Birra Korça brewery in Korçë, Albania. The photograph establishes the local brewing heritage but does not show the advertised Korçë beer-and-food street festival or a performance.',
      note: 'actual Korçë brewery, festival itself not photographed', representative: true
    },
    'KY-0226': {
      file: 'Pistach harvest - panoramio.jpg', author: 'r-dekker',
      license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'A genuine pistachio harvest photographed near Nafplion, Greece, in August 2011. Illustrates Greek pistachio growing, not the Aegina island pistachio festival or its market stalls.',
      note: 'genuine Greek pistachio harvest near Nafplion, not Aegina festival', representative: true
    },
    'KY-0421': {
      file: 'Easter egg rolling avenham park.jpg', author: 'MartyHopkirk',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'People taking part in an actual traditional Easter egg-rolling event at Avenham Park in Preston, England, in 2009. This is an example of the activity, not the specific local event described.',
      note: 'real Easter egg rolling in Preston in 2009, different venue', representative: true
    },
    'KY-0424': {
      file: 'Berlin niketown 02.05.2013 13-31-45.jpg', author: 'Dirk Ingo Franke',
      license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'Historic Nike Niketown flagship storefront in Berlin, photographed in May 2013, shortly before that branch closed. An illustration of Nike flagship shopping, not a current open-store listing.',
      note: 'former Berlin Nike flagship photographed in 2013; branch later closed', representative: true
    },
    'KY-0505': {
      file: 'Nike Store, 67 Avenue des Champs-Élysées, 75008 Paris, October 2014.jpg',
      author: 'Mauro Parra-Miranda', license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'The historic Nike storefront at 67 Avenue des Champs-Élysées in Paris, pictured in October 2014. Predates the newer House of Innovation concept; current interior and storefront are not depicted.',
      note: 'actual Champs-Élysées Nike store in 2014, before House of Innovation', representative: true
    },
    'KY-0526': {
      file: 'Vaude Standort Tettnang Deutschland.jpg', author: 'Vaude',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Real VAUDE company headquarters in Tettnang, Germany, photographed in 2013. The photograph shows the brand premises, but not the factory outlet sales floor or current clothing selection.',
      note: 'actual Tettnang VAUDE headquarters, not outlet interior', representative: true
    },
    'KY-0527': {
      file: 'Trigema Zentrale Februar 2024.jpg', author: 'TRIGEMA',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual TRIGEMA headquarters in Burladingen, Germany, published with verified rights permission in 2024. It shows the manufacturer premises, not the clothing production tour or factory outlet.',
      note: 'actual TRIGEMA headquarters, not a visitor production tour', representative: true
    },
    'KY-0531': {
      file: 'PUMA Outlet Store in der Outlet City in Metzingen - panoramio.jpg',
      author: 'qwesy qwesy', license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'A real PUMA outlet store in Metzingen, Germany, photographed for Panoramio. This illustrates German outlet shopping but is not the PUMA outlet at Geiselwind described on the card.',
      note: 'actual German PUMA outlet in Metzingen, not Geiselwind', representative: true
    },
    'KY-0666': {
      file: 'Falke Lager in Schmallenberg.jpg', author: 'Stefan Didam',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Real FALKE storage and distribution premises in Schmallenberg, Germany, photographed in 2012. The image shows the sock-maker operation, not a factory shop interior or merchandise.',
      note: 'actual FALKE Schmallenberg premises, not factory shop floor', representative: true
    },
    'KY-0703': {
      file: 'Figurka slona I.jpg', author: 'Dobroš',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'A real glazed elephant-shaped ceramic object marked KT Maříž 1999, associated with ceramic artist Kryštof Trubáček. Shows an actual Maříž ceramic piece, not the painting-your-own workshop.',
      note: 'genuine Maříž ceramic work, workshop not photographed', representative: true
    },
    'KY-0749': {
      file: 'Ateliér skla-Galerie-Sklářská huť (Sušice) 01.jpg',
      author: 'František Šťastný', license: 'CC BY 4.0', licensePath: 'by/4.0',
      alt: 'Actual small Czech glassworks in Sušice, where historic and modern glassmaking techniques are practised. Illustrates a Czech workshop, not the advertised Svoboda glassworks in another village.',
      note: 'real Czech glassworks in Sušice, not Svoboda factory', representative: true
    },
    'KY-0802': {
      file: 'Blaudruck, Immaterielles Kulturerbe der Menschheit, Werkstatt zu Einbeck.jpg',
      author: 'Nadar13a', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'A genuine traditional German Blaudruck indigo-fabric-printing workshop photographed in Einbeck. Illustrates the UNESCO-recognised craft, not the specific blueprinting workshop at Scheeßel.',
      note: 'real Einbeck indigo-printing workshop, not Scheeßel venue', representative: true
    },
    'KY-0805': {
      file: "Objets d'art forain provenant du Tribulum.jpg", author: 'Musée de La Fabuloserie',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real fairground-art objects from Alain Bourbonnais’s collection, photographed or supplied by Musée de La Fabuloserie in France. These show collection objects, not the outdoor animated sculpture garden.',
      note: 'actual La Fabuloserie collection objects, not its sculpture garden', representative: true
    },
    'KY-1008': {
      file: 'Crepulja (Zavičajni muzej Trstenik) -1.jpg', author: 'JelenaVuk',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Traditional Serbian crepulja earthen bread-baking dish from the Regional Museum in Trstenik. Illustrates Serbian hearth-bread equipment, not the Jeremija Museum of Bread or an active baking demonstration.',
      note: 'historic Serbian bread-baking vessel from a different museum', representative: true
    },
    'KY-1113': {
      file: 'Merveilleux111.jpg', author: 'Hortensja Bukietowa',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'A genuine chocolate Merveilleux meringue cake from Aux Merveilleux de Fred, served with tea at the Knokke, Belgium, branch. Shows the correct bakery product, not the Lille shop itself.',
      note: 'actual Merveilleux de Fred cake from Knokke branch, not Lille', representative: true
    },
    'KY-1118': {
      file: 'Makedonsko slatko od dunji, jabolka i orevi.jpg', author: 'Orhidejasonce',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Authentic Macedonian slatko of quince, apples and walnuts served with a glass of water. Illustrates the traditional hospitality sweet but not the card’s wild-fig version or poppy cake.',
      note: 'authentic Macedonian quince-and-apple slatko, not wild fig', representative: true
    },
    'KY-1125': {
      file: 'Vaffel.jpg', author: 'Øyvind Holmstad',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'An actual Norwegian waffle served at Eiktunet café in Gjøvik and photographed in November 2013. Shows a Norwegian café waffle, but not Elgstua’s famously large waffles or elk-themed café.',
      note: 'real Norwegian waffle from Eiktunet in Gjøvik, not Elgstua', representative: true
    },
    'KY-1133': {
      file: 'Smoked fish in Riga main market.jpg', author: 'Dudva',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Genuine smoked fish being sold at Riga Central Market in Latvia, photographed in 2012. Illustrates Latvian fish-smoking food traditions, not Dieniņas fisherman’s farm or its smoking demonstration.',
      note: 'actual Riga smoked fish market, not Dieniņas fisherman farm', representative: true
    },
    'KY-1138': {
      file: 'Pastelería "El Pozo"-2009.jpg', author: 'Tamorlan',
      license: 'CC BY 3.0', licensePath: 'by/3.0',
      alt: 'The actual old Pastelería El Pozo bakery frontage at Calle del Pozo 8, Madrid, photographed in 2009. It shows the right historic shop, but neither its current opening hours nor pastries today.',
      note: 'actual Madrid Pastelería El Pozo premises photographed in 2009', representative: false
    }
  };
  for (const [id, item] of Object.entries(verifiedKym499)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license === 'Public domain'
        ? 'https://creativecommons.org/publicdomain/mark/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 499
    });
  }
  // Pass500: 18 additional sources, individually verified for Commons reuse.
  // Each different site, date or illustrative subject is identified in its caption.
  const verifiedKym500 = {
    'KY-0109': {
      file: 'Bessières Eglise Saint Jean Baptiste.jpg', author: 'Didier Descouens',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'The actual Saint-Jean-Baptiste church in Bessières, France, near the town square associated with the giant Easter omelette tradition. This photograph was made in 2014 and does not depict omelette cooking or crowds.',
      note: 'actual Bessières town landmark, not the giant omelette event', representative: true
    },
    'KY-0261': {
      file: 'Common porcini mushroom (Boletus edulis), Hiiumaa, Estonia.jpg',
      author: 'Hartmut Schmidt Heidelberg', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real edible porcini mushroom growing on Hiiumaa island in Estonia. Illustrates a species foraged in Estonian forests, but not the advertised guided mushroom-and-berry walk or its organiser.',
      note: 'real Estonian forest porcini, guided foraging walk not shown', representative: true
    },
    'KY-0301': {
      file: 'Badger Cornwall 1.jpg', author: 'Prosthetic Head',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'Genuine Eurasian badger photographed in Cornwall, England. Illustrates the animal sought on a Wakehurst after-dark wildlife visit; this was not taken at Wakehurst and does not show a night-time group outing.',
      note: 'real British badger from Cornwall, not the Wakehurst night watch', representative: true
    },
    'KY-0317': {
      file: 'Pick your own strawberries - geograph.org.uk - 7028196.jpg',
      author: 'Jonathan Billinger', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Actual visitors’ pick-your-own strawberries in Benhall, Suffolk, England. It illustrates fruit picking, not the named Primrose Vale farm in Gloucestershire or its complete range of crops.',
      note: 'actual UK pick-your-own strawberries, different farm', representative: true
    },
    'KY-0320': {
      file: 'Strawberry greenhouse at a pick-your-own farm, near Den Burg, Texel, 2022.jpg',
      author: 'DimiTalen', license: 'CC0 1.0', licensePath: 'zero/1.0',
      alt: 'Real strawberry greenhouse at a pick-your-own farm in Oudeschild on Texel, Netherlands, photographed in 2022. It is not La Fragola de Bosch or evidence of that business’s current visitor access.',
      note: 'real Dutch strawberry greenhouse on Texel, different operator', representative: true
    },
    'KY-0324': {
      file: 'Fresones.JPG', author: 'Juan Emilio Prades Bel',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual boxes of fresh Huelva strawberries photographed in Spain. This shows the regional produce but not the Rociana del Condado farm’s field-to-packing guided operation.',
      note: 'genuine Huelva strawberries in crates, not the named packing tour', representative: true
    },
    'KY-0418': {
      file: 'A cherry orchard with sheep in Bemmel.jpg', author: 'Cultureel Gelderland',
      license: 'CC0 1.0', licensePath: 'zero/1.0',
      alt: 'Actual flowering cherry orchard with grazing sheep in Bemmel, Gelderland, Netherlands, photographed in April 2021. Shows Dutch spring blossom, not the specific Royal Blossom Festival or its programmed events.',
      note: 'real Netherlands cherry orchard in bloom, festival not shown', representative: true
    },
    'KY-0508': {
      file: 'G-20 - Nike Store Hamburg Spitalerstraße 01.jpg', author: 'Frank Schwichtenberg',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real Nike retail storefront in Hamburg, Germany, photographed around the 2017 G20 period. It demonstrates the German brand store, not the Nike factory outlet at Herzogenaurach or its prices.',
      note: 'actual Hamburg Nike store, not Herzogenaurach factory outlet', representative: true
    },
    'KY-0646': {
      file: 'Ferrara Cathedral 01.jpg', author: 'scuba04',
      license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Actual Saint George Cathedral in Ferrara, Italy, photographed as the town landmark beside the old Al Brindisi tavern. The tavern entrance, interior and any meal are not pictured.',
      note: 'actual Ferrara cathedral landmark, tavern beside it not pictured', representative: true
    },
    'KY-0728': {
      file: 'Rotermann Quarter in 2023.jpg', author: 'Liilia Moroz',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Real renovated Rotermann Quarter street architecture in Tallinn, Estonia, photographed in June 2023. Shows the design district surroundings, not Tallinn Design House’s fashion displays or inside the boutique.',
      note: 'genuine Tallinn Rotermann design district, not shop interior', representative: true
    },
    'KY-0862': {
      file: '1985 Fræna Trollkyrkja 05.JPG', author: 'Frode Inge Helland',
      license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
      alt: 'A real Norwegian marble cave entrance at Trollkyrkja in former Fræna municipality, photographed in 1985. Illustrates Norwegian marble-cave geology, not Bergtatt mine or its underground raft trip.',
      note: 'real Norwegian marble cave at Trollkyrkja, not Bergtatt mine', representative: true
    },
    'KY-0962': {
      file: '2018 Brekkefossen overlooks Flåm.jpg', author: 'mendhak',
      license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'Actual view over the Flåm valley and Brekkefossen waterfall, Norway, photographed in 2018. This is the correct destination landscape, but no Flåm Zipline cable, platform or rider is shown.',
      note: 'real Flåm valley scenery, not the zipline equipment or ride', representative: true
    },
    'KY-1028': {
      file: '39.91723° N, 20.18471° E - Albania - Bee hives.jpg',
      author: 'Sharon Hahn Darlin', license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Actual beehive boxes photographed in Albania. They show the local beekeeping practice but not Morava bee farm, a summer honey harvest demonstration or the beekeeper described.',
      note: 'real Albanian bee hives, not the named Morava farm', representative: true
    },
    'KY-1049': {
      file: 'Franckova zgrada u Vodovodnoj, Zagreb.jpg', author: 'Mnalis',
      license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      alt: 'Actual historic Franck coffee-company building on Vodovodna Street in Zagreb, Croatia. This shows the genuine brand’s premises, not the separate Franck Experience Store or a coffee-roasting demonstration.',
      note: 'real Zagreb Franck company building, not experience store', representative: true
    },
    'KY-1051': {
      file: 'Bilberries and lingonberries.jpg', author: 'Ypsilon from Finland',
      license: 'CC0 1.0', licensePath: 'zero/1.0',
      alt: 'Real wild bilberries and lingonberries gathered in Finland in autumn. Illustrates the fruit enjoyed at Blueberry Days, Plav, Montenegro; not that event, mountain setting or any stall.',
      note: 'real Nordic bilberries and lingonberries, not Plav festival', representative: true
    },
    'KY-1059': {
      file: 'Gjirokastër, Albania November 2022 - Montain Tea.jpg',
      author: 'Sharon Hahn Darlin', license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Real Sideritis scardica Albanian mountain tea photographed in Gjirokastër in November 2022. It illustrates a regional herbal-tea ingredient but not the Lazarat home blending session.',
      note: 'authentic Albanian mountain tea, not the advertised blending visit', representative: true
    },
    'KY-1062': {
      file: 'Traditional Olive Press - Ethnographic Museum - Berat - Albania (27647952497).jpg',
      author: 'Adam Jones', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      alt: 'A real traditional olive press exhibited inside the Ethnographic Museum in Berat, Albania. Shows historic regional olive-oil equipment, not a present-day farm culinary tour or live olive-pressing demonstration.',
      note: 'actual Berat museum olive press, not modern tasting tour', representative: true
    },
    'KY-1145': {
      file: 'Å Lofoten.jpg', author: 'Sam Greenhalgh',
      license: 'CC BY 2.0', licensePath: 'by/2.0',
      alt: 'Real Å fishing village in Lofoten, Norway, photographed as the destination for the historic bakery. The working 1844 bakery, bread and cinnamon rolls are not pictured in this village view.',
      note: 'real Å village in Lofoten, old bakery not shown', representative: true
    }
  };
  for (const [id, item] of Object.entries(verifiedKym500)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 500
    });
  }
  // Pass501: verified Commons source descriptions and licence metadata.
  const verifiedKym501 = {
  "KY-0150": {
    "file": "A Regatta before Palazzo Grassi in Venice.jpg",
    "author": "Venice-life",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "A genuine Venetian rowing regatta passing Palazzo Grassi and San Samuele on the Grand Canal in 2009. The photograph is not identified as the Festa della Sensa ceremony.",
    "note": "Venetian regatta, specific Sensa ceremony not confirmed",
    "representative": true
  },
  "KY-0540": {
    "file": "Trigema Fabrikverkauf in Nußdorf.JPG",
    "author": "Claus Ableiter",
    "license": "CC BY-SA 3.0",
    "licensePath": "by-sa/3.0",
    "alt": "A real TRIGEMA factory outlet photographed in Nußdorf near Überlingen, Baden-Württemberg, in 2009. It is a different branch from the proposed Baiersbronn stop.",
    "note": "actual TRIGEMA outlet in Nußdorf, not Baiersbronn",
    "representative": true
  },
  "KY-1128": {
    "file": "Музей Сету, кафе.jpg",
    "author": "Olga1969",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Photograph identified as the Seto museum café in Värska, Estonia, taken in March 2017. The photograph does not establish current menus or live folklore performances.",
    "note": "actual Seto museum café context, current service not verified",
    "representative": true
  },
  "KY-1197": {
    "file": "Cassatelle di Sant'Agata.JPG",
    "author": "Triquetra",
    "license": "CC BY-SA 2.5",
    "licensePath": "by-sa/2.5",
    "alt": "Genuine Sicilian cassatelle di Sant’Agata photographed in 2007. These are examples of the regional pastry tradition, not confirmed as products of Pasticceria Savia.",
    "note": "traditional Sicilian pastry, Savia shop not verified",
    "representative": true
  },
  "KY-1072": {
    "file": "Boza and Boem šnita in Sarajevo.JPG",
    "author": "BiHVolim",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Authentic boza drinks and Boem šnita desserts photographed in Sarajevo in 2010. The named Tip-Top confectionery is not identified as the producer.",
    "note": "actual Sarajevo boza and dessert, exact shop not confirmed",
    "representative": true
  }
};
  for (const [id, item] of Object.entries(verifiedKym501)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 501
    });
  }
  // Pass502: documented Commons source descriptions and licences.
  const verifiedKym502 = {
  "KY-0052": {
    "file": "Panigiri, Aghia Sophia, Kambos, Ikaria, Greece.jpg",
    "author": "adamansel52",
    "license": "CC BY 2.0",
    "licensePath": "by/2.0",
    "alt": "A genuine panigiri at Aghia Sophia in Kambos, Ikaria, Greece, photographed in September 2015. Other village celebrations may look different.",
    "note": "actual Greek village panigiri, Ikaria",
    "representative": false
  },
  "KY-1027": {
    "file": "Lakror me spinaq 41.jpg",
    "author": "Resnjari",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Traditional spinach lakror photographed in 2021; an example of the Albanian dish, not a meal documented at Xharshë Farm.",
    "note": "traditional lakror; farm not pictured",
    "representative": true
  },
  "KY-1151": {
    "file": "Tortas de aceite.jpg",
    "author": "Dodo",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Artisan olive-oil tortas displayed in a Seville pastry shop in 2009. The producer is not identified as Upita de los Reyes.",
    "note": "Seville olive-oil tortas; producer not identified",
    "representative": true
  },
  "KY-1137": {
    "file": "Gent - Patisserie Bloch 1.jpg",
    "author": "LimoWreck",
    "license": "CC BY-SA 3.0",
    "licensePath": "by-sa/3.0",
    "alt": "The original Patisserie Bloch shop in Ghent photographed in February 2008, before the heritage business revival. Not a current shop photograph.",
    "note": "historic Bloch shop, 2008; current outlet not pictured",
    "representative": true
  }
};
  for (const [id, item] of Object.entries(verifiedKym502)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 502
    });
  }
  // Pass503: documented Commons sources and licences.
  const verifiedKym503 = {
  "KY-1055": {
    "file": "Sapphire Adizes with the Iskre Mladosti orchestra in Kotor (July 2019).jpg",
    "author": "Dusko Miljanic",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "A performance at KotorArt on 17 July 2019, at the summer stage in Kotor, Montenegro.",
    "note": "actual KotorArt concert, 2019",
    "representative": false
  },
  "KY-0244": {
    "file": "Pêche à la drague de la coquille Saint-Jacques (Ifremer 00569-68141 - 25373).jpg",
    "author": "Xavier Caisey / Ifremer",
    "license": "CC BY 4.0",
    "licensePath": "by/4.0",
    "alt": "Historic photograph of scallop fishing vessels in the Bay of Saint-Brieuc, Brittany; the festival itself is not pictured.",
    "note": "local scallop fishing context; historical cropped Commons image, not festival",
    "representative": true
  },
  "KY-1141": {
    "file": "Pão de Rala-Apresentação.jpg",
    "author": "Manuel Facas Vicente",
    "license": "CC BY-SA 3.0",
    "licensePath": "by-sa/3.0",
    "alt": "A traditional Portuguese pão de rala with marzipan sweets, photographed in 2013; the Pastelaria Violeta shop and its own products are not identified.",
    "note": "convent sweet example; Violeta not pictured",
    "representative": true
  },
  "KY-0086": {
    "file": "Fonyód market, basketry, 2016 Hungary.jpg",
    "author": "Globetrotter19",
    "license": "CC BY-SA 3.0",
    "licensePath": "by-sa/3.0",
    "alt": "Basketry at the real Fonyód market near Lake Balaton in Hungary in 2016; representative of Hungarian craft markets, not the Szentendre event.",
    "note": "Hungarian craft market example; not Szentendre",
    "representative": true
  }
};
  for (const [id, item] of Object.entries(verifiedKym503)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 503
    });
  }
  // Pass505: two source-verified photographs, recovered from Pass503.
  const verifiedKym505 = {
  "KY-0289": {
    "file": "Blake Hall Essex The Old Coach House garden pergola entrance arch 01.jpg",
    "author": "Acabashi",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Garden pergola at the Old Coach House, Blake Hall, Essex, during a real National Garden Scheme open day on 8 June 2025.",
    "note": "actual National Garden Scheme open day; original image credited without additional edits",
    "representative": false
  },
  "KY-0053": {
    "file": "Macedonia Independence Day (7957611164).jpg",
    "author": "Prince Roy",
    "license": "CC BY 2.0",
    "licensePath": "by/2.0",
    "alt": "Skopje on North Macedonia Independence Day, 8 September 2012; this historical photograph does not establish fireworks or a specific ceremony.",
    "note": "historical Independence Day photograph, Skopje 2012; fireworks not verified",
    "representative": false
  }
};
  for (const [id, item] of Object.entries(verifiedKym505)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 505
    });
  }
  // Pass506: source-verified shop exterior.
  const verifiedKym506 = {
  "KY-1087": {
    "file": "Vijzelgracht 15.jpg",
    "author": "Ceescamel",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "The historic shopfront at Vijzelgracht 15, Amsterdam, home of Patisserie Holtkamp; photographed in February 2019.",
    "note": "actual Holtkamp shop building, exterior only; original image credited without additional edits",
    "representative": false
  }
};
  for (const [id, item] of Object.entries(verifiedKym506)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 506
    });
  }
  // Pass507: three individually documented licensed photographs.
  const verifiedKym507 = {
  "KY-0119": {
    "file": "Insalata grika alla sagra.jpeg",
    "author": "Florixc",
    "license": "CC0 1.0",
    "licensePath": "zero/1.0",
    "alt": "Traditional insalata grika served at the actual Martignano village sagra in Salento, Puglia, on 11 July 2015; a past example of the region’s food festivals.",
    "note": "actual Puglia village food festival dish; historical photo",
    "representative": false
  },
  "KY-1067": {
    "file": "Robert Bisha and Iso Polyphonic Choir- Ohrid Summer Festival 2018.jpg",
    "author": "Liridon",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "A real choir performance at Ohrid Summer Festival in St Sophia church on 10 August 2018; representative of local choral performances, not the Ohrid International Choir Festival.",
    "note": "representative local choir performance at a different Ohrid festival; not the advertised event",
    "representative": true
  },
  "KY-1097": {
    "file": "Apples in an orchard in Lofthus, Hardanger, Norway, 2025-tunliweb.jpg",
    "author": "Svein Magne Tunli",
    "license": "CC BY-SA 4.0",
    "licensePath": "by-sa/4.0",
    "alt": "Red apples growing in a real orchard in Lofthus, Hardanger, Norway, on 17 August 2025; illustrates local fruit growing, not verified as Helleland Gard or its farm shop.",
    "note": "representative orchard in the correct village; not verified as Helleland Gard",
    "representative": true
  }
};
  for (const [id, item] of Object.entries(verifiedKym507)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + item.note;
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit,
      license_url: item.license.startsWith('CC0')
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/' + item.licensePath + '/',
      representativeForDifferentPlace: item.representative,
      subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage,
      fallbackAlt: 'Alternate Wikimedia delivery of the same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 507
    });
  }
  // Pass508: sixteen individually source-page-verified replacement photographs.
  const verifiedKym508 = {
  "KY-0252": {
    "file": "2018 flower carpet at Grand Place, Brussels (DSCF6849).jpg",
    "author": "Trougnouf (Benoit Brummer)",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "A large floral mosaic at the 2018 Brussels Flower Carpet in Belgium; illustrates flower-petal art, not the Dutch Bloemendagen event.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:2018%20flower%20carpet%20at%20Grand%20Place%2C%20Brussels%20(DSCF6849).jpg"
  },
  "KY-0329": {
    "file": "Bad Rippoldsau-Schapbach Alternativer Wolf- und Bärenpark Schwarzwald Bär.jpg",
    "author": "PantaRhei",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "A bear photographed at the actual Alternative Wolf and Bear Park in the Black Forest in May 2018; not the Christmas lantern event.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Bad%20Rippoldsau-Schapbach%20Alternativer%20Wolf-%20und%20B%C3%A4renpark%20Schwarzwald%20B%C3%A4r.jpg"
  },
  "KY-0369": {
    "file": "Historic Skofja Loka (15006834041).jpg",
    "author": "MollySVH",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "The historic town of Škofja Loka, Slovenia, photographed in 2014; this is the setting, not a photograph of the Historial festival.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Historic%20Skofja%20Loka%20(15006834041).jpg"
  },
  "KY-0389": {
    "file": "Wood stove of smoke sauna of Kuusijärvi, Kuninkaanmäki, Vantaa, Finland, 2023 April - 2.jpg",
    "author": "Simo Räsänen (Ximonic)",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "A wood fire heating a real Finnish smoke sauna in Vantaa in April 2023; representative of sauna heating, not the competition.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Wood%20stove%20of%20smoke%20sauna%20of%20Kuusij%C3%A4rvi%2C%20Kuninkaanm%C3%A4ki%2C%20Vantaa%2C%20Finland%2C%202023%20April%20-%202.jpg"
  },
  "KY-0410": {
    "file": "Dordogne 2025 summer 04.jpg",
    "author": "Øyvind Holmstad",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "The actual Saturday market in Sarlat, Dordogne, France, on 2 August 2025, showing the local market experience.",
    "representative": false,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Dordogne%202025%20summer%2004.jpg"
  },
  "KY-0414": {
    "file": "Black Truffles - Fiera del Tartufo - Alba - Province of Cuneo, Italy - 21 Nov. 2010.jpg",
    "author": "Irene Grassi",
    "license": "CC BY-SA 2.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "Black truffles at the Alba truffle fair in Italy in November 2010; representative of Italian truffle fairs, not the Fragno fair.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Black%20Truffles%20-%20Fiera%20del%20Tartufo%20-%20Alba%20-%20Province%20of%20Cuneo%2C%20Italy%20-%2021%20Nov.%202010.jpg"
  },
  "KY-0529": {
    "file": "Ei-chocolatier.JPG",
    "author": "Oriel",
    "license": "Public domain",
    "license_url": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "A Belgian chocolatier assembling chocolate eggs at the Choco-Laté fair in Bruges in 2007; not the Defroidmont workshop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Ei-chocolatier.JPG"
  },
  "KY-0534": {
    "file": "Vintage enamelware (51341679040).jpg",
    "author": "Jean L.",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Decorated vintage enamel kitchenware including jugs and a teapot; illustrates enamelware, not RIESS products or its factory.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Vintage%20enamelware%20(51341679040).jpg"
  },
  "KY-0690": {
    "file": "Making a silver chain, 12 (25).jpg",
    "author": "W.carter (Ann-Sophie Qvarnström)",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "A silversmith hammering a pattern on a silver chain at a Swedish workshop in Visby; illustrates the craft, not Arven in Bergen.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Making%20a%20silver%20chain%2C%2012%20(25).jpg"
  },
  "KY-0691": {
    "file": "Knitting machine arbetes museum.jpg",
    "author": "Dvortygirl",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "A circular knitting machine at Sweden’s Museum of Work in Norrköping; illustrates textile machinery, not the Woolpower factory.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Knitting%20machine%20arbetes%20museum.jpg"
  },
  "KY-0696": {
    "file": "Machine for candy-making (Menton).jpg",
    "author": "Tangopaso",
    "license": "Public domain",
    "license_url": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "An early nineteenth-century candy-making machine at Confiserie Herbin in Menton, France; illustrates historic sweets equipment, not the Danish Bonbon Museum.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Machine%20for%20candy-making%20(Menton).jpg"
  },
  "KY-0748": {
    "file": "Harrachov, sklárna, 2022 (02).jpg",
    "author": "Draceane",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Glassworking tools at Harrachov glassworks in Czechia, photographed in 2022; illustrates Czech glassmaking, not Koulier or its baubles.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Harrachov%2C%20skl%C3%A1rna%2C%202022%20(02).jpg"
  },
  "KY-0860": {
    "file": "Underground entrance at S side of Llyn Cwmorthin, nr Tal Llyn and Cwmorthin House 36.jpg",
    "author": "Llywelyn2000",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "The Cwmorthin quarry area near Tanygrisiau in North Wales; illustrates the mining landscape, not the Go Below guided zipline or free fall. Do not enter abandoned mines independently.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Underground%20entrance%20at%20S%20side%20of%20Llyn%20Cwmorthin%2C%20nr%20Tal%20Llyn%20and%20Cwmorthin%20House%2036.jpg"
  },
  "KY-1052": {
    "file": "Bocce.JPG",
    "author": "Robert Fleming",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Players enjoying bocce at Villa Bruno in Italy; illustrates the ball game, not the Tivat Bocce Olympics in Montenegro.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Bocce.JPG"
  },
  "KY-1057": {
    "file": "Onufri Icon Berat Albania 2013.jpg",
    "author": "Pasztilla (Attila Terbócs)",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "A historical painted icon in the Onufri Museum in Berat, Albania; illustrates traditional iconography, not Master Drini’s workshop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Onufri%20Icon%20Berat%20Albania%202013.jpg"
  },
  "KY-1058": {
    "file": "Carpet weaving (6788240726).jpg",
    "author": "Thomas Quine",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Carpet weaving photographed in Krujë, Albania, in 2010; illustrates Albanian weaving, not the Lazarat workshop or its meal.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Carpet%20weaving%20(6788240726).jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym508)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 508
    });
  }
  const verifiedKym509 = {
  "KY-1061": {
    "file": "Ujvara dhe ura e Kryeziut Puke.jpg",
    "author": "AMcreative1",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "The actual Kryeziu waterfall and bridge in Pukë, northern Albania, photographed in 2021.",
    "representative": false,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Ujvara%20dhe%20ura%20e%20Kryeziut%20Puke.jpg"
  },
  "KY-0372": {
    "file": "Solcava Slovenia 1.jpg",
    "author": "Doremo",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "The village of Solčava in Slovenia; shows the actual setting, not its village games or mountain market.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Solcava%20Slovenia%201.jpg"
  },
  "KY-0362": {
    "file": "Scotland Haggis.jpg",
    "author": "Chris Brown (zoonabar)",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Haggis displayed for sale in Scotland; shows the traditional food, not the haggis-hurling competition.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Scotland%20Haggis.jpg"
  },
  "KY-0094": {
    "file": "Saeima piedalās gaismas festivālā \"Staro Rīga\" (6357214209).jpg",
    "author": "Juris Vīgulis / Saeima Chancellery",
    "license": "CC BY-SA 2.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "Riga’s parliament illuminated for Staro Rīga in 2011; illustrates light festivals in Riga, not White Night itself.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Saeima%20piedal%C4%81s%20gaismas%20festiv%C4%81l%C4%81%20%22Staro%20R%C4%ABga%22%20(6357214209).jpg"
  },
  "KY-0605": {
    "file": "Ringridning.sønderborg.jpg",
    "author": "Erik Christensen",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Traditional ring-riding in Sønderborg, Denmark, in 2007; illustrates the ring-jousting tradition, not the moped version.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Ringridning.s%C3%B8nderborg.jpg"
  },
  "KY-0705": {
    "file": "Estonia, Tallinn, Old Town, Woman Selling Woolen Goods 150422-74.jpg",
    "author": "Richard Maack (Richardmaackphotography)",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "A woollen-goods seller in Tallinn Old Town; illustrates Estonian wool crafts, not the named Handicraft House.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Estonia%2C%20Tallinn%2C%20Old%20Town%2C%20Woman%20Selling%20Woolen%20Goods%20150422-74.jpg"
  },
  "KY-1020": {
    "file": "Pljevaljski sir.jpg",
    "author": "Milica Buha",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Traditional cheese from Pljevlja in Montenegro; illustrates regional cheese, not the Puletić farm or its particular products.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Pljevaljski%20sir.jpg"
  },
  "KY-0751": {
    "file": "Knitting on Juta's Stockings.jpg",
    "author": "Lauren \"Lolly\" Weinhold",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Hand-knitting stockings using a pattern from Folk Knitting in Estonia; illustrates the craft, not the Magasiait shop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Knitting%20on%20Juta's%20Stockings.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym509)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 509
    });
  }
  const verifiedKym510 = {
  "KY-0067": {
    "file": "Egg Toss! (8649785663).jpg",
    "author": "Virginia State Parks staff",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "An egg-tossing game at Virginia State Parks in 2013; illustrates the game, not the World Egg Throwing Championships in England.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Egg%20Toss%21%20%288649785663%29.jpg"
  },
  "KY-0361": {
    "file": "Relax - Flickr - Rob Oo.jpg",
    "author": "Rob Oo",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Wild seals resting west of Terschelling in the Dutch Wadden Sea; illustrates regional seal watching, not the Danish Mandø excursion.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Relax%20-%20Flickr%20-%20Rob%20Oo.jpg"
  },
  "KY-0367": {
    "file": "KUD Kosta Abrasevic.JPG",
    "author": "PetarM",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Kosta Abrašević folklore group from Serbia, illustrating regional folk costumes and dance; the Jurjevanje festival itself is not verified in this photo.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:KUD%20Kosta%20Abrasevic.JPG"
  },
  "KY-0528": {
    "file": "Knitting machine.jpg",
    "author": "Halisbahar",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Circular knitting machines photographed in Türkiye in 2021; illustrates industrial knitwear manufacturing, not the Saint James factory in France.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Knitting%20machine.jpg"
  },
  "KY-0704": {
    "file": "Woodcarving workshop.jpg",
    "author": "Ptjackyll",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "A woodcarver’s workshop photographed in 2022; illustrates traditional woodworking tools, not the Old Crafts Workshop in Vilnius.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Woodcarving%20workshop.jpg"
  },
  "KY-0742": {
    "file": "The Christmas shop at Christmas - geograph.org.uk - 8214795.jpg",
    "author": "Neil Owen",
    "license": "CC BY-SA 2.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "Christmas shop in Cheddar, Somerset, in December 2025; illustrates a festive specialist shop, not the Victorian Christmas Shop in Bourton-on-the-Water.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:The%20Christmas%20shop%20at%20Christmas%20-%20geograph.org.uk%20-%208214795.jpg"
  },
  "KY-0974": {
    "file": "\"Casa Otomana\", Mostar 7.jpg",
    "author": "LBM1948",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Carved wooden cupboard in the Ottoman House in Mostar, Bosnia and Herzegovina; illustrates regional woodcarving, not an identified Konjic-made piece.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:%22Casa%20Otomana%22%2C%20Mostar%207.jpg"
  },
  "KY-1036": {
    "file": "Chickpea bread and persimmon butter.jpg",
    "author": "CB and GK",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Chickpea bread with persimmon butter; illustrates chickpea bread generally, not the traditional recipe or bakery in Korçë.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Chickpea%20bread%20and%20persimmon%20butter.jpg"
  },
  "KY-1054": {
    "file": "PSK Balkan na Prokletijama.jpg",
    "author": "Ranacgo",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Ropojana Valley in the Montenegrin Prokletije mountains near Gusinje; illustrates the regional scenery, not Ali Pasha Springs themselves.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:PSK%20Balkan%20na%20Prokletijama.jpg"
  },
  "KY-1056": {
    "file": "Panairi i Zejeve - Gjirokaster.jpg",
    "author": "ShkelzenRexha",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Craft fair in Gjirokastër, Albania, photographed in 2015; illustrates the local craft scene, not Viktor’s specific woodcarving workshop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Panairi%20i%20Zejeve%20-%20Gjirokaster.jpg"
  },
  "KY-1071": {
    "file": "Baklava in Sarajevo 84 in LJubljana.jpg",
    "author": "Alex Sirac",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "Baklava served at Sarajevo 84 in Ljubljana, Slovenia; illustrates Bosnian-style sweets, not the Ramis confectionery in Sarajevo.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Baklava%20in%20Sarajevo%2084%20in%20LJubljana.jpg"
  },
  "KY-1124": {
    "file": "Bakery in Oslo, Norway.jpg",
    "author": "Ulflarsen",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Ille Brød sourdough bakery in Oslo, Norway; illustrates Norwegian artisan baking, not Bergshaven or its specific family bakery.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Bakery%20in%20Oslo%2C%20Norway.jpg"
  },
  "KY-1140": {
    "file": "Brisas do lis.jpg",
    "author": "Sandra Costa",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Brisas do Lis, an egg-and-almond pastry from Leiria, Portugal; illustrates Portuguese confectionery, not the distinct Brisas da Figueira or Bijou shop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Brisas%20do%20lis.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym510)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 510
    });
  }

  const verifiedKym511 = {
  "KY-0321": {
    "file": "Giardini Ravino scene.jpg",
    "author": "IGTaylor",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Peacock in Giardini Ravino on Ischia, Italy; illustrates the birds, not the San Michele farm near Ravenna.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Giardini%20Ravino%20scene.jpg"
  },
  "KY-0366": {
    "file": "Slovene Folklore Dancers 6.jpg",
    "author": "Prunk",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Slovenian folklore dancers photographed in 2011; illustrates traditional dress and dance, not the Kamnik costume festival.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Slovene%20Folklore%20Dancers%206.jpg"
  },
  "KY-0385": {
    "file": "Knitting with hands by Shagil Kannur.jpg",
    "author": "Shagil Kannur",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Hand knitting photographed in 2021; illustrates the craft, not Finland’s Heavy Metal Knitting competition.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Knitting%20with%20hands%20by%20Shagil%20Kannur.jpg"
  },
  "KY-0667": {
    "file": "Metal and wooden kitchen ware.jpg",
    "author": "Olympian Xeus",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Kitchenware retail shelves photographed in 2022; illustrates the products, not the GEFU outlet or its workshop.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Metal%20and%20wooden%20kitchen%20ware.jpg"
  },
  "KY-0684": {
    "file": "Candy making, Prague.jpg",
    "author": "Choi2451",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Handmade candy production in Prague in 2015; illustrates the craft, not Les Confiseurs in Rouen.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Candy%20making%2C%20Prague.jpg"
  },
  "KY-0711": {
    "file": "Doces do Algarve IMG 8560 2.JPG",
    "author": "Manuelvbotelho",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Traditional sweets from the Algarve, including almond and fig sweets; illustrates Portuguese confectionery, not Casa Lapão in Vila Real.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Doces%20do%20Algarve%20IMG%208560%202.JPG"
  },
  "KY-0722": {
    "file": "Interior de un centro outlet.jpg",
    "author": "Correoscar",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Interior of a Nike outlet in Zaragoza, Spain; illustrates outlet shopping, not Castel Guelfo in Italy.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Interior%20de%20un%20centro%20outlet.jpg"
  },
  "KY-1050": {
    "file": "Quad.jpg",
    "author": "Ewa and Bartek (Szumyk)",
    "license": "CC BY-SA 2.5",
    "license_url": "https://creativecommons.org/licenses/by-sa/2.5/",
    "alt": "A Kymco Mxer quad photographed at a Polish scouting event; illustrates the vehicle, not the guided Goranci Highlands excursion.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Quad.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym511)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 511
    });
  }

  const verifiedKym512 = {
  "KY-1066": {
    "file": "Macedonian oro.jpg",
    "author": "Ketitalevska",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Traditional oro dance at the Ilinden Days festival in Bitola; illustrates North Macedonian dance, not the Pobrazhenie festival.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Macedonian%20oro.jpg"
  },
  "KY-1073": {
    "file": "Bosanska Šnita (left).JPG",
    "author": "BiHVolim",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Bosanska šnita, a Bosnian sweet pastry, photographed in 2010; illustrates regional confectionery, not the Jabuka shop in Zenica.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Bosanska%20%C5%A0nita%20%28left%29.JPG"
  },
  "KY-1074": {
    "file": "Trilece.jpg",
    "author": "Albatrosda",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Homemade trileçe from an Albanian food photography submission; illustrates Albanian cakes, not the Reka Pasticeri shop in Tirana.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Trilece.jpg"
  },
  "KY-1076": {
    "file": "Almond cake.jpg",
    "author": "Salim Fadhley",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Sticky almond cake photographed by Salim Fadhley; illustrates the main ingredient and dessert type, not an authenticated Perast torte.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Almond%20cake.jpg"
  },
  "KY-1086": {
    "file": "Vanilla ice cream cone.JPG",
    "author": "© BrokenSphere",
    "license": "CC BY-SA 3.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "A vanilla ice cream cone photographed in 2008; illustrates the dessert, not Van der Linde’s specific Amsterdam cream ice cream.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Vanilla%20ice%20cream%20cone.JPG"
  },
  "KY-1121": {
    "file": "Almond cake (2290984121).jpg",
    "author": "stu_spivack",
    "license": "CC BY-SA 2.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "An almond cake photographed in 2008; illustrates the dessert type, not the distinct traditional Rab island almond cake.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Almond%20cake%20%282290984121%29.jpg"
  },
  "KY-1123": {
    "file": "BLAAFARVEVÆRKET (Cobalt Works Blue pigment factory koboltmalm 1773-1893) Open-air museum Modum NORWAY 2025-08-13 Haugfossen waterfall Simoa river Haugfosstråkka Thranestua kafé café uteservering etc IMG 1499.jpg",
    "author": "Wolfmann",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "Historic country store and café buildings at Blaafarveværket in Norway; illustrates the setting, not Vognildsbua in Oppdal.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:BLAAFARVEV%C3%86RKET%20%28Cobalt%20Works%20Blue%20pigment%20factory%20koboltmalm%201773-1893%29%20Open-air%20museum%20Modum%20NORWAY%202025-08-13%20Haugfossen%20waterfall%20Simoa%20river%20Haugfosstr%C3%A5kka%20Thranestua%20kaf%C3%A9%20caf%C3%A9%20uteservering%20etc%20IMG%201499.jpg"
  },
  "KY-1126": {
    "file": "Suksessterte på Lena cafe.jpg",
    "author": "Øyvind Holmstad",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Suksessterte from Holmstad Hjemmebakeri at Mett&Go café in Lena, Norway; illustrates Norwegian baking, not the Aanerud bakery.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Suksessterte%20p%C3%A5%20Lena%20cafe.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym512)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 512
    });
  }

  const verifiedKym513 = {
  "KY-0352": {
    "file": "Klosterneuburg - Stift.JPG",
    "author": "C.Stadler/Bwag",
    "license": "CC BY-SA 3.0 AT",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/at/",
    "alt": "Klosterneuburg Abbey, the actual venue of the Leopoldi custom; exterior view, not the barrel slide itself.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Klosterneuburg%20-%20Stift.JPG"
  },
  "KY-0364": {
    "file": "Zoobomb's ben hurt chariot wars.jpg",
    "author": "sarahmirk",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "Bicycle chariot battle at Zoobomb in Portland, Oregon, in 2016; illustrates the unusual sport, not the Welsh race.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Zoobomb%27s%20ben%20hurt%20chariot%20wars.jpg"
  },
  "KY-0387": {
    "file": "Villasukat.jpg",
    "author": "Villasukka123",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Finnish wool socks from the Wiki Loves Living Heritage collection; shows the footwear, not the snow-running race.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Villasukat.jpg"
  },
  "KY-0420": {
    "file": "Melu Põltsamaa kohvikutepäeval.jpg",
    "author": "Oberpahlen",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Live music at Põltsamaa Café Day in 2015; illustrates Estonian pop-up café culture, not the Seto home café event.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Melu%20P%C3%B5ltsamaa%20kohvikutep%C3%A4eval.jpg"
  },
  "KY-0746": {
    "file": "Dale of Norway sweater.jpg",
    "author": "Menswear Market",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Classic Dale of Norway wool sweater; illustrates the clothing brand, not the Dalegarden outlet or café interior.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Dale%20of%20Norway%20sweater.jpg"
  },
  "KY-1044": {
    "file": "Novi Sad, Spens, květinový trh IV.jpg",
    "author": "Aktron / Wikimedia Commons",
    "license": "CC BY 3.0",
    "license_url": "https://creativecommons.org/licenses/by/3.0/",
    "alt": "Flower stalls at the Novi Sad flower market in Serbia; illustrates the market experience, not the Vrbas June Festival.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Novi%20Sad%2C%20Spens%2C%20kv%C4%9Btinov%C3%BD%20trh%20IV.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym513)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 513
    });
  }

  const verifiedKym514 = {
  "KY-1077": {
    "file": "Kotorska krempita.jpg",
    "author": "Milica Buha",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Traditional Montenegrin Kotor cream cake photographed in 2021; illustrates local cakes, not confirmed from Forza Pasticceria.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Kotorska%20krempita.jpg"
  },
  "KY-1116": {
    "file": "Llokume me arra.jpg",
    "author": "Klea E. A.*",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Albanian walnut dessert photographed in 2022; illustrates regional walnut sweets, not the specific Përmet reshedi recipe.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Llokume%20me%20arra.jpg"
  },
  "KY-1130": {
    "file": "Koigi mõisa meierei 09.02.2021.jpg",
    "author": "Sillerkiil",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Old dairy house at Koigi manor, Estonia; illustrates the historic dairy setting, not the Soomaa Meierei café.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Koigi%20m%C3%B5isa%20meierei%2009.02.2021.jpg"
  },
  "KY-1131": {
    "file": "Orange hour in village.jpg",
    "author": "Maasaak",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Estonian farmyard in Ida-Viru County, photographed in winter; illustrates rural surroundings, not the Piesta Kuusikaru farm café.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Orange%20hour%20in%20village.jpg"
  },
  "KY-1174": {
    "file": "Marzipan - Lisbon, Portugal - DSC07057.JPG",
    "author": "Daderot",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Shaped marzipan sweets including fish in Lisbon; illustrates Portuguese shaped confectionery, not the Trancoso sardine pastry recipe.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Marzipan%20-%20Lisbon%2C%20Portugal%20-%20DSC07057.JPG"
  }
};
  for (const [id, item] of Object.entries(verifiedKym514)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 514
    });
  }

  const verifiedKym515 = {
  "KY-0693": {
    "file": "Forum Des Halles, Paris.jpg",
    "author": "V7m",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Actual Vestre outdoor furniture at Forum des Halles, Paris, photographed in 2020; shows products by the manufacturer, not The Plus factory in Norway.",
    "representative": true,
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Forum%20Des%20Halles%2C%20Paris.jpg"
  }
};
  for (const [id, item] of Object.entries(verifiedKym515)) {
    const current = PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!current) continue;
    const file = encodeURIComponent(item.file).replace(/%2F/g, '/');
    const commonsPage = 'https://commons.wikimedia.org/wiki/File:' + file;
    const credit = item.author + ' · ' + item.license + ' · Wikimedia Commons · ' + (item.representative ? 'Contextual photograph; see caption.' : 'Actual subject or venue.');
    Object.assign(current, {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=960',
      url: commonsPage, alt: item.alt, credit, license_url: item.license_url,
      representativeForDifferentPlace: item.representative, subjectCheckNeeded: false,
      fallbackSrc: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + file + '?width=960',
      fallbackUrl: commonsPage, fallbackAlt: 'Alternate delivery of same photograph. ' + item.alt,
      fallbackCredit: credit, lastPhotoUpgradePass: 515
    });
  }

  // Pass517: distinct source-checked photographs.
  const distinct517 = {
  "KY-0126": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Atlantic_puffin_with_fresh_catch_of_sand_eels.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Atlantic_puffin_with_fresh_catch_of_sand_eels.jpg",
    "alt": "Atlantic puffin carrying sand eels in flight off Skomer, Wales; photographed in June 2024.",
    "credit": "Chris Down · CC BY 4.0 · Wikimedia Commons · Actual subject or location.",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "representativeForDifferentPlace": false,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Atlantic_puffin_with_fresh_catch_of_sand_eels.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Atlantic_puffin_with_fresh_catch_of_sand_eels.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Atlantic puffin carrying sand eels in flight off Skomer, Wales; photographed in June 2024.",
    "fallbackCredit": "Chris Down · CC BY 4.0 · Wikimedia Commons · Actual subject or location.",
    "lastPhotoUpgradePass": 517
  },
  "KY-0263": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Flamingos_2204-0292.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Flamingos_2204-0292.jpg",
    "alt": "Flamingos at the actual Pont de Gau bird park in the Camargue; photographed in June 2025.",
    "credit": "Mozzihh · CC BY-SA 4.0 · Wikimedia Commons · Actual subject or location.",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "representativeForDifferentPlace": false,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Flamingos_2204-0292.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Flamingos_2204-0292.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Flamingos at the actual Pont de Gau bird park in the Camargue; photographed in June 2025.",
    "fallbackCredit": "Mozzihh · CC BY-SA 4.0 · Wikimedia Commons · Actual subject or location.",
    "lastPhotoUpgradePass": 517
  },
  "KY-0177": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fruit_blossom_orchard_above_S%C3%B8rfjorden%2C_Hardanger%2C_Norway%2C_2022-tunliweb.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Fruit_blossom_orchard_above_S%C3%B8rfjorden%2C_Hardanger%2C_Norway%2C_2022-tunliweb.jpg",
    "alt": "Flowering fruit trees above Sørfjorden, Hardanger, Norway, with the fjord and mountains in spring.",
    "credit": "Svein Magne Tunli · CC BY-SA 4.0 · Wikimedia Commons · Actual subject or location.",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "representativeForDifferentPlace": false,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Fruit_blossom_orchard_above_S%C3%B8rfjorden%2C_Hardanger%2C_Norway%2C_2022-tunliweb.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Fruit_blossom_orchard_above_S%C3%B8rfjorden%2C_Hardanger%2C_Norway%2C_2022-tunliweb.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Flowering fruit trees above Sørfjorden, Hardanger, Norway, with the fjord and mountains in spring.",
    "fallbackCredit": "Svein Magne Tunli · CC BY-SA 4.0 · Wikimedia Commons · Actual subject or location.",
    "lastPhotoUpgradePass": 517
  },
  "KY-1097": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Orchard%2C_Lofthus%2C_Sep_2014.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Apple_Orchard%2C_Lofthus%2C_Sep_2014.jpg",
    "alt": "Apple orchard in Lofthus in September 2014; illustrates local fruit production, not a verified photograph of Helleland Gard.",
    "credit": "M. King · CC BY 2.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "representativeForDifferentPlace": true,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Apple_Orchard%2C_Lofthus%2C_Sep_2014.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Apple_Orchard%2C_Lofthus%2C_Sep_2014.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Apple orchard in Lofthus in September 2014; illustrates local fruit production, not a verified photograph of Helleland Gard.",
    "fallbackCredit": "M. King · CC BY 2.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "lastPhotoUpgradePass": 517
  },
  "KY-0523": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%C5%9Awiat_toru%C5%84skiego_piernika.JPG?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:%C5%9Awiat_toru%C5%84skiego_piernika.JPG",
    "alt": "Photograph from the World of Toruń Gingerbread exhibition, documenting local gingerbread traditions.",
    "credit": "Muzealnik · CC BY-SA 3.0 · Wikimedia Commons · Actual subject or location.",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "representativeForDifferentPlace": false,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/%C5%9Awiat_toru%C5%84skiego_piernika.JPG?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:%C5%9Awiat_toru%C5%84skiego_piernika.JPG",
    "fallbackAlt": "Alternate delivery of same photograph. Photograph from the World of Toruń Gingerbread exhibition, documenting local gingerbread traditions.",
    "fallbackCredit": "Muzealnik · CC BY-SA 3.0 · Wikimedia Commons · Actual subject or location.",
    "lastPhotoUpgradePass": 517
  },
  "KY-1075": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_candy_shop_-_Old_Skopje_Bazaar.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Traditional_candy_shop_-_Old_Skopje_Bazaar.jpg",
    "alt": "Traditional candy shop in Skopje Old Bazaar in December 2025; the named Slastičarnica Ohrid is not verified.",
    "credit": "Orce Wiki · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "representativeForDifferentPlace": true,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Traditional_candy_shop_-_Old_Skopje_Bazaar.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Traditional_candy_shop_-_Old_Skopje_Bazaar.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Traditional candy shop in Skopje Old Bazaar in December 2025; the named Slastičarnica Ohrid is not verified.",
    "fallbackCredit": "Orce Wiki · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "lastPhotoUpgradePass": 517
  },
  "KY-1166": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mand%C3%B8bussen_2010.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Mand%C3%B8bussen_2010.jpg",
    "alt": "The actual Vester Vedsted to Mandø tractor bus, photographed in July 2010.",
    "credit": "Erik Christensen · CC BY-SA 3.0 · Wikimedia Commons · Actual subject or location.",
    "license_url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "representativeForDifferentPlace": false,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mand%C3%B8bussen_2010.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Mand%C3%B8bussen_2010.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. The actual Vester Vedsted to Mandø tractor bus, photographed in July 2010.",
    "fallbackCredit": "Erik Christensen · CC BY-SA 3.0 · Wikimedia Commons · Actual subject or location.",
    "lastPhotoUpgradePass": 517
  },
  "KY-0311": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Queijo_da_Serra_da_Estrela_curado.jpg?width=960",
    "url": "https://commons.wikimedia.org/wiki/File:Queijo_da_Serra_da_Estrela_curado.jpg",
    "alt": "Cured Serra da Estrela cheese from Portugal; shows the finished regional cheese rather than a cheese-making demonstration.",
    "credit": "Adriao · CC BY 3.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "license_url": "https://creativecommons.org/licenses/by/3.0/",
    "representativeForDifferentPlace": true,
    "subjectCheckNeeded": false,
    "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Queijo_da_Serra_da_Estrela_curado.jpg?width=960",
    "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Queijo_da_Serra_da_Estrela_curado.jpg",
    "fallbackAlt": "Alternate delivery of same photograph. Cured Serra da Estrela cheese from Portugal; shows the finished regional cheese rather than a cheese-making demonstration.",
    "fallbackCredit": "Adriao · CC BY 3.0 · Wikimedia Commons · Contextual photograph; see caption.",
    "lastPhotoUpgradePass": 517
  }
};
  for (const [id, patch] of Object.entries(distinct517)) { if (PASS112_ONLINE_PHOTO_PREVIEW[id]) Object.assign(PASS112_ONLINE_PHOTO_PREVIEW[id], patch); }

  // Pass518: link normalization from explicit legacy CC credit, not an independent rights determination.
  const links518 = {"KY-0016":{"credit":"Wknight94 · CC BY-SA 3.0 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0018":{"credit":"Jason Puddephatt · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0021":{"credit":"Dennis Thorley · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0023":{"credit":"Caravanum · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0026":{"credit":"AK-Bino · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0029":{"credit":"Dr. Thomas Liptak · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0030":{"credit":"Andreas Schwarzkopf · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0040":{"credit":"Mayer Bruno · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0041":{"credit":"C.Stadler/Bwag · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0043":{"credit":"GraziaMartaAnna · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0044":{"credit":"kallerna · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0045":{"credit":"Chiara Mattirolo / USAG Livorno PAO · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0046":{"credit":"SCDBob~commonswiki · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0047":{"credit":"Mike · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0048":{"credit":"Branko Radovanović · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0050":{"credit":"Draceane · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0061":{"credit":"Alainklee · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0064":{"credit":"David Stowell · CC BY-SA 2.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0069":{"credit":"Peter Evans · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0071":{"credit":"Colin Smith · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0073":{"credit":"Furya · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0085":{"credit":"che · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0090":{"credit":"Wikimedia Commons · Andrzej · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0091":{"credit":"Sebastian Maćkiewicz · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0092":{"credit":"L. Vasauskas · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0093":{"credit":"Wikimedia Commons · Bearas · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0110":{"credit":"Julia Folsom · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0111":{"credit":"Box Repsol · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0113":{"credit":"Ángel Serrano Sánchez de León · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0114":{"credit":"Joseolgon · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0115":{"credit":"Youri Trugg · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0118":{"credit":"Jean-Pierre Bazard (Jpbazard) · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0120":{"credit":"Auregann · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0121":{"credit":"epanto · CC BY-SA 2.0 (authentic 2011 Ottobrata festival photograph)","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0123":{"credit":"JennyB30 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0124":{"credit":"Traitor · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0125":{"credit":"Tbc · CC BY-SA 3.0 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0129":{"credit":"Mike Peel · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0130":{"credit":"User Shaund · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0133":{"credit":"Wikimedia Commons photographer · CC BY-SA 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0134":{"credit":"Marcusroos · CC BY-SA 3.0 · Nordens Ark, 2008","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0135":{"credit":"Karl Brodowsky · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0136":{"credit":"ThartmannWiki (Thomas Hartmann) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0137":{"credit":"Bengt-Erice · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0139":{"credit":"Przemek Pietrak · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0141":{"credit":"Ulvar Käärt · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0142":{"credit":"Wikimedia Commons · Simo Räsänen (Ximonic) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0143":{"credit":"RESTORE4Cs (photo: Fabrizio Lecce) · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0144":{"credit":"Ex-situ Iberian lynx conservation programme · CC BY 3.0 ES","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0145":{"credit":"Léodras · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0146":{"credit":"Martin Galea De Giovanni · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0147":{"credit":"Florian Christoph · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0148":{"credit":"el ui · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0149":{"credit":"Ursula Jaeger · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0151":{"credit":"George M. Groutas · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0153":{"credit":"Thomas Dahlstrøm Nielsen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0154":{"credit":"Wikimedia Commons · Jarle Vines · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0156":{"credit":"Lidine Mia · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0157":{"credit":"Elena.laps · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0159":{"credit":"Maester Aemon · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0160":{"credit":"Walter Della Schiava · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0164":{"credit":"Saturnian · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0165":{"credit":"Lasse Keskinen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0166":{"credit":"Vitor Oliveira · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0167":{"credit":"José Antonio Gil Martínez · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0170":{"credit":"Paul van de Velde · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0172":{"credit":"David Anstiss · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0173":{"credit":"Fiver, der Hellseher · CC BY-SA 4.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0174":{"credit":"Dpetrakovic · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0175":{"credit":"Brian Eager · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0179":{"credit":"FOTO:FORTEPAN / Magyar Földrajzi Múzeum / Erdélyi Mór cége · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0180":{"credit":"calflier001 · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0185":{"credit":"Manuelarosi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0187":{"credit":"Wikimedia Commons · Txllxt TxllxT · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0188":{"credit":"Gerd Eichmann · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0193":{"credit":"Mark Anderson · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0194":{"credit":"Partonez · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0195":{"credit":"Holger Ellgaard · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0197":{"credit":"Wikimedia Commons photographer · CC BY-SA 3.0 PL · see original file","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0200":{"credit":"Veljo Runnel · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0202":{"credit":"Daniela Seabra · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0203":{"credit":"Ettorre · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0205":{"credit":"Mid Ireland Tourism · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0206":{"credit":"Saltees · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0207":{"credit":"Mateusz Malta · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0209":{"credit":"Syrio · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0212":{"credit":"Frankie Fouganthin · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0213":{"credit":"Atle Råsberg · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0215":{"credit":"Avi1111 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0216":{"credit":"Brunberg Oy · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0217":{"credit":"FlyingCrimsonPig · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0219":{"credit":"Andrea Critti · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0221":{"credit":"Kenneth Allen · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0224":{"credit":"Eippol · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0228":{"credit":"Zoostar · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0230":{"credit":"POPOVICI Dan Cristian · CC BY-SA 3.0 RO · CC BY-SA 3.0 RO","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0234":{"credit":"Marcelpb 12 · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0235":{"credit":"Paolo La Rocca · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0236":{"credit":"Wickey-nl · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0239":{"credit":"Michele Pittoni · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0241":{"credit":"Roberta F. · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0245":{"credit":"Sivbenteu · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0250":{"credit":"Larisa Sirbu · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0253":{"credit":"Caeciliusinhorto · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0256":{"credit":"Thomas Dahlstrøm Nielsen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0265":{"credit":"Jon Agüera · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0271":{"credit":"Wikimedia Commons · Thomas Bresson · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0272":{"credit":"Bancika · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0274":{"credit":"Mike Norton (miketnorton) · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0276":{"credit":"Tchouk-tchouk nougat · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0277":{"credit":"Calips · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0278":{"credit":"Juanjo Marin · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0290":{"credit":"luiginter · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0292":{"credit":"Joanna Bryant (Jothelibrarian) · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0294":{"credit":"Sven Teschke · CC BY-SA 3.0 DE · CC BY-SA 3.0 DE","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0295":{"credit":"Ralf Roletschek · CC BY-SA 3.0 AT","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0297":{"credit":"Janne Hellsten · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0298":{"credit":"Egien · CC BY 2.5","license_url":"https://creativecommons.org/licenses/by/2.5/"},"KY-0299":{"credit":"Melvin Degiorgio · CC BY-SA 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0300":{"credit":"Txllxt TxllxT · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0302":{"credit":"Zorro2212 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0305":{"credit":"Buiobuione · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0307":{"credit":"Jolanta Dyr · CC BY-SA 3.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0309":{"credit":"Emilio J. Rodríguez Posada · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0310":{"credit":"José António Correia Photography · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0312":{"credit":"James Shelton32 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0314":{"credit":"José Goncalves · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0315":{"credit":"Edry1998 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0316":{"credit":"Roger Cornfoot · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0319":{"credit":"Bill Boaden · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0322":{"credit":"mosh_Gustav · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0323":{"credit":"Luis Miguel Fuertes · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0327":{"credit":"Peter O'Connor (anemoneprojectors) · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0328":{"credit":"Wladyslaw Sojka · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0333":{"credit":"KalervoK · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0334":{"credit":"theowoo · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0339":{"credit":"Kora27 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0341":{"credit":"RThiele · CC BY-SA 3.0 · Kiel Week regatta, 2003 (historic event photograph)","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0342":{"credit":"Friedrich Magnussen / Stadtarchiv Kiel · CC BY-SA 3.0 DE","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0344":{"credit":"Norbert Utz · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0347":{"credit":"LensaCibi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0348":{"credit":"Hermann Hammer · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0349":{"credit":"Arths-at · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0350":{"credit":"MatthiasKabel · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0353":{"credit":"Evelyne Scherer (Evelyscher) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0355":{"credit":"Pakeha · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0356":{"credit":"Oliver Cossalter · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0357":{"credit":"Paul Hermans · CC BY-SA 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0358":{"credit":"Erik Christensen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0363":{"credit":"Joanna Bryant (Jothelibrarian) · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0365":{"credit":"Martin Lelong · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0374":{"credit":"Superchilum · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0375":{"credit":"Nikolesa · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0376":{"credit":"Palickap · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0378":{"credit":"Petr Štefek · CC BY 1.0","license_url":"https://creativecommons.org/licenses/by/1.0/"},"KY-0379":{"credit":"Karel FRYDRÝŠEK (Fry72) · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0381":{"credit":"Magdalena Bryll (Cefeida) · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0382":{"credit":"JagaKRA · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0383":{"credit":"Zalasem1 · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0384":{"credit":"Amikosik · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0390":{"credit":"Linda Lötjönen · CC BY 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0391":{"credit":"Frank Vassen · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0396":{"credit":"Wikimedia Commons · T. Müller · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0397":{"credit":"Ryan Hodnett · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0399":{"credit":"ConchiArroyo · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0400":{"credit":"Mariola Setien · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0402":{"credit":"Jerónimo Roure Pérez · CC BY-SA 4.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0403":{"credit":"antonio moreno · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0404":{"credit":"Javier Perez Montes · CC BY-SA 4.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0405":{"credit":"José Antonio Gil Martínez · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0407":{"credit":"Barcex · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0409":{"credit":"Véronique PAGNIER · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0412":{"credit":"anaru · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0413":{"credit":"Sahgdg · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0419":{"credit":"Vaido Otsar · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0422":{"credit":"Ave Maria Mõistlik · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0426":{"credit":"Le plombier du désert · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0431":{"credit":"Messe Düsseldorf · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0432":{"credit":"Guilhem Vellut · CC BY 2.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0433":{"credit":"Roger Veringmeier · CC BY 4.0 · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0434":{"credit":"Gmihail · CC BY-SA 3.0 RS","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0436":{"credit":"Tim Strater · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0437":{"credit":"Ad Meskens · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0442":{"credit":"Ian Greig · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0443":{"credit":"PaulT · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0444":{"credit":"John5199 · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0445":{"credit":"Albert Bridge · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0447":{"credit":"Andrew Curtis · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0450":{"credit":"Simon_sees · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0451":{"credit":"Avi1111 / Dr Avishai Teicher · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0455":{"credit":"FrDr · CC BY-SA 4.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0456":{"credit":"kent (slowpoke748) · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0457":{"credit":"Wikimedia Commons · Valentina 84 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0462":{"credit":"Viktar Palstsiuk (Unomano) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0464":{"credit":"Gord Webster (thievingjoker) · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0465":{"credit":"Fraxinus Croat · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0466":{"credit":"Fraxinus · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0467":{"credit":"Ludovic Péron · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0468":{"credit":"Stefan Didam · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0469":{"credit":"Djani Behram · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0470":{"credit":"kallerna · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0471":{"credit":"Hans Põldoja · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0474":{"credit":"Ishita Batra · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0477":{"credit":"Julian Herzog · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0480":{"credit":"C T Johansson · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0481":{"credit":"Frode Inge Helland · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0484":{"credit":"Krzysztof Ziarnek (Kenraiz) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0485":{"credit":"Pvg17 · CC BY-SA 3.0 PL","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0487":{"credit":"Bryan Ledgard · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0488":{"credit":"TenthEagle · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0489":{"credit":"Avi1111 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0492":{"credit":"Jcca76 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0494":{"credit":"Heparina1985 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0497":{"credit":"Frnevado · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0499":{"credit":"Neitram · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0500":{"credit":"Pedro Ribeiro Simões · CC BY 2.0 · see original file","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0503":{"credit":"Benjamín Núñez González · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0506":{"credit":"qwesy qwesy · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0509":{"credit":"FelixReimann · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0510":{"credit":"Adl252 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0511":{"credit":"Travelling Joe · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0513":{"credit":"Phrontis · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0514":{"credit":"Roger Kidd · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0516":{"credit":"Fernando Losada Rodríguez · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0517":{"credit":"Benh LIEU SONG · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0518":{"credit":"Pierre André · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0519":{"credit":"ianpudsey · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0520":{"credit":"qwesy qwesy · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0521":{"credit":"Andy Hay · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0522":{"credit":"Holger.Ellgaard · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0525":{"credit":"Андрей Романенко · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0530":{"credit":"mairievald'ajol · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0533":{"credit":"Wikimedia Commons · Nxr-at · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0535":{"credit":"Balise42 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0536":{"credit":"Wikimedia Commons · Davidi Vardi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0537":{"credit":"Gerd Eichmann · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0538":{"credit":"FlorianB26 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0539":{"credit":"Daniel Cox · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0541":{"credit":"Aliva Sahoo · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0542":{"credit":"Jorge Franganillo · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0543":{"credit":"Lysippos · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0544":{"credit":"Martin Addison · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0545":{"credit":"Jason Trbovich · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0546":{"credit":"אמפל · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0548":{"credit":"W. Bulach · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0549":{"credit":"Geoff Holland · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0551":{"credit":"LiverpoolJane · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0552":{"credit":"Sparragus · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0554":{"credit":"Spudgun67 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0555":{"credit":"xiquinhosilva · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0556":{"credit":"The wub · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0557":{"credit":"Roman Boed · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0558":{"credit":"PEPE GADEIRAS · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0559":{"credit":"Diego Baglieri · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0560":{"credit":"Davidebuono · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0562":{"credit":"Sharon Hahn Darlin · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0564":{"credit":"Myrabella · CC BY-SA 3.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0565":{"credit":"Archangel12 · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0567":{"credit":"Avi1111 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0572":{"credit":"Christian David · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0574":{"credit":"HenkvD · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0575":{"credit":"Gabriel (Wikimedia user Kgbo) · CC BY-SA 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0580":{"credit":"Flominator · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0582":{"credit":"Nilfanion · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0583":{"credit":"Paul Hermans · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0584":{"credit":"FrDr · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0586":{"credit":"Philip Halling · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0587":{"credit":"Colin Smith · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0588":{"credit":"Hufi (Christoph Hufnagl) · CC BY-SA 2.0 DE","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0589":{"credit":"luckypörof · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0590":{"credit":"ArminFlickr · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0591":{"credit":"Marek Śliwecki · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0593":{"credit":"Deror_avi · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0594":{"credit":"Wladyslaw (Taxiarchos228) · CC BY-SA 2.0 DE","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0598":{"credit":"Mogens Engelund · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0600":{"credit":"Lesnydzban · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0603":{"credit":"Kotivalo · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0607":{"credit":"René Hourdry · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0608":{"credit":"Ludvig14 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0613":{"credit":"Sputnikcccp · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0616":{"credit":"Thomas Dahlstrøm Nielsen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0618":{"credit":"Katy AM · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0621":{"credit":"Lars Nilsson · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0622":{"credit":"Chin tin tin · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0626":{"credit":"Paul Hermans · CC BY-SA 4.0 · actual underground gallery, 2024","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0628":{"credit":"LPLT · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0629":{"credit":"Pierre André Leclercq · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0631":{"credit":"Glaurent · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0632":{"credit":"César2701 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0633":{"credit":"Reading Tom · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0634":{"credit":"Alexander Kachkaev · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0635":{"credit":"Anne Burgess · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0636":{"credit":"Gerd Eichmann · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0639":{"credit":"Øyvind Holmstad · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0641":{"credit":"בר · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0643":{"credit":"Andreas Praefcke · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0644":{"credit":"Jorge Franganillo · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0645":{"credit":"Jorge Franganillo · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0647":{"credit":"Toxophilus · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0649":{"credit":"Sinikka Halme · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0651":{"credit":"Vitor Oliveira · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0652":{"credit":"Jorge Franganillo · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0653":{"credit":"GualdimG · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0654":{"credit":"Derbrauni · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0655":{"credit":"Nemo bis · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0656":{"credit":"Yukio 12 · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0657":{"credit":"Alexandre Vialle · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0659":{"credit":"Chris Allen · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0663":{"credit":"Victuallers · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0664":{"credit":"Peter I. Vardy · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0670":{"credit":"Arnaud 25 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0672":{"credit":"Pudelek · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0673":{"credit":"Wolfmann · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0676":{"credit":"Tamorlan · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0678":{"credit":"CardosoSousa1988 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0679":{"credit":"GualdimG · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0681":{"credit":"SBakker98 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0682":{"credit":"Pinpin · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0683":{"credit":"Pimprenel · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0685":{"credit":"Massimilianogalardi · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0686":{"credit":"Gryffindor · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0687":{"credit":"Tiia Monto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0688":{"credit":"Tiia Monto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0689":{"credit":"Hanne Dale / Tekstilindustrimuseet · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0694":{"credit":"Jojo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0697":{"credit":"David Huang · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0698":{"credit":"Rüdiger Stehn · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0699":{"credit":"Kardoslavik · CC BY-SA 4.0 · see original file","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0700":{"credit":"Art Jarka · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0702":{"credit":"Daryl Durand · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0706":{"credit":"Wikimedia Commons · HartOve · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0709":{"credit":"MarStey · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0713":{"credit":"ArtProf · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0715":{"credit":"Markus3 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0719":{"credit":"Patty Ho · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0720":{"credit":"Anila amataj · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0721":{"credit":"Turismo Emilia Romagna · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0724":{"credit":"Palickap · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0726":{"credit":"Rimantas Lazdynas · CC BY-SA 3.0 · historic factory exterior, 2010 (museum opened in 2012)","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0729":{"credit":"Ville Koistinen · CC BY 2.5","license_url":"https://creativecommons.org/licenses/by/2.5/"},"KY-0730":{"credit":"Mathsci · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0731":{"credit":"Pacopac · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0735":{"credit":"Andrew Abbott / Geograph · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0736":{"credit":"Philip Pankhurst · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0737":{"credit":"Gerald England / Geograph · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0738":{"credit":"Llywelyn2000 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0739":{"credit":"Ian S · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0743":{"credit":"Awjrichards · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0744":{"credit":"Niels Elgaard Larsen · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0745":{"credit":"Ragnar1904 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0747":{"credit":"Christoph Strässler · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0753":{"credit":"ROFI44WIK · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0758":{"credit":"Anna Alexander Olsson · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0759":{"credit":"Anthony Parkes · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0761":{"credit":"Peter Barr · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0762":{"credit":"Andy Farrell · CC BY-SA 1.0","license_url":"https://creativecommons.org/licenses/by-sa/1.0/"},"KY-0763":{"credit":"Wikifan75 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0764":{"credit":"Wikimedia Commons · Matt Brown · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0766":{"credit":"Aleksandar Miskov · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0767":{"credit":"Baumi · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0768":{"credit":"Senada Kusi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0769":{"credit":"Sonia Budini · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0771":{"credit":"Jacquesverlaeken · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0772":{"credit":"Wikimedia Commons · Vlivasilic · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0773":{"credit":"C messier · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0774":{"credit":"MartinVMtl · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0775":{"credit":"Chrysaetus · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0776":{"credit":"Aretipapad · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0778":{"credit":"Ивайло Манушев (Ivaylo Manushev) · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0780":{"credit":"Mindaur · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0783":{"credit":"Polonist · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0785":{"credit":"Wikimedia Commons · Bjoertvedt · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0788":{"credit":"José Gonçalves · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0789":{"credit":"Associazione Culturale Borbonica Sotterranea · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0790":{"credit":"Svein Magne Tunli · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0791":{"credit":"Mikael Lindmark · CC BY-SA 2.5","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0792":{"credit":"Wikibardamu · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0793":{"credit":"Joska Kristall GmbH & Co. KG · CC BY-SA 3.0 Germany","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0797":{"credit":"Wikimedia Commons · Klaus Hermsen · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0799":{"credit":"Arnaud 25 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0803":{"credit":"Corradox · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0804":{"credit":"Rundvald · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0807":{"credit":"Rudi Winter · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0808":{"credit":"Cleopatra Browne · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0811":{"credit":"umbrellahead56 · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0812":{"credit":"Emphyrio1983 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0813":{"credit":"MPerkowski · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0816":{"credit":"Photoneill · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0819":{"credit":"Wikimedia Commons · NearEMPTiness · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0821":{"credit":"Tiia Monto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0822":{"credit":"Brigitte · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0825":{"credit":"Miomir Magdevski · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0826":{"credit":"Martin Brož · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0827":{"credit":"Adam Jones · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0832":{"credit":"Vladislav Bezrukov · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0833":{"credit":"Espaespa · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0837":{"credit":"Ruukel · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0838":{"credit":"Miika Silfverberg · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0840":{"credit":"LuisMAfonso · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0850":{"credit":"Wikimedia Commons · Niklasmagnussonstockholm · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0854":{"credit":"SkyMaja · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0856":{"credit":"Juan Emilio Prades Bel · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0858":{"credit":"DS Pugh · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0867":{"credit":"Jojo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0868":{"credit":"Jojo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0869":{"credit":"Marek Mróz · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0872":{"credit":"Davide Mauro · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0873":{"credit":"The Cosmonaut · CC BY-SA 2.5 Canada","license_url":"https://creativecommons.org/licenses/by-sa/2.5/"},"KY-0876":{"credit":"Lidija Škrljec · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0878":{"credit":"Ken Eckert · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0879":{"credit":"Красимир Косев · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0880":{"credit":"VinceB · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0881":{"credit":"Tiia Monto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0884":{"credit":"Lesbardd · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0886":{"credit":"michael clarke stuff · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0890":{"credit":"Kristoffer hh · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0891":{"credit":"Bouke ten Cate · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0894":{"credit":"Keith Ruffles · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0897":{"credit":"Williamson.est · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0901":{"credit":"Dea Danijela · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0903":{"credit":"Zcvetkovic · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0906":{"credit":"Onno Zweers · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0913":{"credit":"Crispin Purdye / Geograph · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0920":{"credit":"Zairon · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0923":{"credit":"Ninara · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-0925":{"credit":"Jiří Bernard · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0929":{"credit":"Calistemon · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0930":{"credit":"Slyronit · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0931":{"credit":"Elisabeth Höll · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0932":{"credit":"MartiSorg · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0936":{"credit":"Tiia Monto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0939":{"credit":"Carroll Pierce · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0940":{"credit":"Unukorno · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-0944":{"credit":"Tijana Mijatović · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0945":{"credit":"Vilensija · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0946":{"credit":"Dosmi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0949":{"credit":"Baltictrails.eu · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0952":{"credit":"Rickard Törnblad · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0953":{"credit":"MikaelLindmark · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0956":{"credit":"Florian Pépellin · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0963":{"credit":"Petar Milošević · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0964":{"credit":"Wikimedia Commons contributor · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-0968":{"credit":"Miljan Simonović · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0975":{"credit":"Boris Maric · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0976":{"credit":"Cro-Cop · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0979":{"credit":"Prof saxx · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-0980":{"credit":"BiHVolim · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0981":{"credit":"Milica Buha · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0982":{"credit":"Milica Buha · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0984":{"credit":"Alexkom000 · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0985":{"credit":"Alexkom000 · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-0987":{"credit":"Miomir Magdevski · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0988":{"credit":"G.Kanushi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0989":{"credit":"Arianit · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0990":{"credit":"Visar Kola · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0995":{"credit":"MirelaAndoni · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0996":{"credit":"Indridyrmishi · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0997":{"credit":"Pasztilla (Attila Terbócs) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-0998":{"credit":"ViolaCiv · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1004":{"credit":"Ksenija Putilin · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1005":{"credit":"d_proffer (Dave Proffer) · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1006":{"credit":"Лушкоска · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1007":{"credit":"Bioklempner · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1010":{"credit":"Wikimedia Commons contributor · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1012":{"credit":"Geograf208 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1013":{"credit":"D00shan · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1014":{"credit":"MarkoStankovic88 · CC BY-SA 4.0 · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1015":{"credit":"Nacionalni park Una · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1016":{"credit":"NH53 · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1017":{"credit":"Europemaster · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1018":{"credit":"Erwan Martin · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1021":{"credit":"Javier Sánchez Portero · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1022":{"credit":"milun tadic · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1023":{"credit":"Ad Meskens · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1025":{"credit":"Resnjari · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1026":{"credit":"Bujtina e Alpinistëve · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1030":{"credit":"Pasztilla (Attila Terbócs) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1031":{"credit":"Margott · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1032":{"credit":"Saranda lover · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1033":{"credit":"SualdoDino · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1034":{"credit":"Inkey · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1038":{"credit":"Rašo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1043":{"credit":"Cyrus Roepers · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1045":{"credit":"Marko Randjic · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1047":{"credit":"Minja Klarić · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1053":{"credit":"Milica Buha · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1060":{"credit":"RedinaQose1996 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1063":{"credit":"Avi1111 (Dr Avishai Teicher) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1064":{"credit":"Orce Wiki · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1065":{"credit":"Explorer1940 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1068":{"credit":"ImogenX · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1069":{"credit":"PajaBG · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1070":{"credit":"BuhaM · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1078":{"credit":"Redon Skikuli · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1082":{"credit":"Matěj Baťha · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1083":{"credit":"Ryan Snyder · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1091":{"credit":"29cm · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-1092":{"credit":"Croq · CC BY-SA 3.0 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1098":{"credit":"Lars Rogstad · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1102":{"credit":"Derbrauni · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1103":{"credit":"Kreutzkamm · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1104":{"credit":"GrandCelinien · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1106":{"credit":"Saggittarius A · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1107":{"credit":"Enzo Rippa · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1109":{"credit":"Avi1111 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1110":{"credit":"Joonas Plaan · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1112":{"credit":"Zorro2212 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1114":{"credit":"Sadko · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1115":{"credit":"Buona1 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1120":{"credit":"Dreamy Pixel · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-1122":{"credit":"Nemracc · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1127":{"credit":"Fredrik Tersmeden · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1129":{"credit":"Olga1969 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1134":{"credit":"Savannah Grandfather · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1135":{"credit":"Adriao · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-1139":{"credit":"Tamorlan · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-1142":{"credit":"Z thomas · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-1143":{"credit":"Hutschi · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1144":{"credit":"List Hospitality Group · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1146":{"credit":"GraceKelly · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1147":{"credit":"Topperis · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1152":{"credit":"Jitka Erbenová (cheva) · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1158":{"credit":"Elrond · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1159":{"credit":"Antiquary · CC BY-SA 4.0 · photograph of the actual Pontcysyllte Aqueduct","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1161":{"credit":"Konditorei Zauner · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1163":{"credit":"Arianit · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1164":{"credit":"DimitrisP67 · CC BY-SA 4.0 · Wikimedia Commons","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1168":{"credit":"michael clarke stuff · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-1170":{"credit":"Pjotr Savitski · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1171":{"credit":"Lauren Stevens · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1173":{"credit":"Draceane · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1175":{"credit":"Alvesgaspar (Joaquim Gaspar) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1176":{"credit":"Chedlund808 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1177":{"credit":"Emanuele Schembri · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1184":{"credit":"Pasztilla aka Attila Terbócs · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1189":{"credit":"Sweetlana2211 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1193":{"credit":"Mikkoau · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1194":{"credit":"Pedro J Pacheco · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1196":{"credit":"VetK2O3 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1199":{"credit":"Isidro Jabato · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1202":{"credit":"Marek69 · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1205":{"credit":"AlekosCY · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1206":{"credit":"Holger Uwe Schmitt · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1207":{"credit":"Marco Ottobelli · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1209":{"credit":"AnonymousGuyFawkes · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1210":{"credit":"Guttorm Flatabø · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1211":{"credit":"Sb2s3 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1213":{"credit":"Radosław Botev (Fundacja Nomos) · CC BY 3.0 Poland","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-1214":{"credit":"Danrok (Dan Marsh) · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1216":{"credit":"Mojo0306 · CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/"},"KY-1217":{"credit":"J Hokkanen · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1219":{"credit":"Adam Bishop · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1220":{"credit":"Zinimus · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1222":{"credit":"Christoph Strässler · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-1224":{"credit":"Velichka Trichkova · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-1227":{"credit":"Langhorns · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1229":{"credit":"Mooonswimmer · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-1231":{"credit":"Tranceliner · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1234":{"credit":"Thomas Quine · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-1235":{"credit":"Stefan Wisselink · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1237":{"credit":"Macamax · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1239":{"credit":"Robert Powell · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1242":{"credit":"DanielValahul · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1243":{"credit":"Arba Hatashi · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1245":{"credit":"Wikimedia Commons · Lower Silesia · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1247":{"credit":"Wikiolo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1251":{"credit":"Pudelek · CC BY-SA 4.0 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1252":{"credit":"NGC 54 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1253":{"credit":"Elekes Andor · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-1254":{"credit":"Wojsyl · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1255":{"credit":"Asurnipal · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1256":{"credit":"Asurnipal · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1258":{"credit":"Peris Vitalis · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1259":{"credit":"Smiley.toerist · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1260":{"credit":"Wikimedia Commons · Giuseppe Pinto · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1262":{"credit":"Marta Magalhães · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1263":{"credit":"Mateus2019 · CC BY-SA 3.0 · actual museum interior, 2024","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1268":{"credit":"Altahrïm · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1269":{"credit":"LoriStrang · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1271":{"credit":"Bellina 09 · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1274":{"credit":"Mghamburg (creator inferred from original upload) · CC BY 2.5; attribution to confirm","license_url":"https://creativecommons.org/licenses/by/2.5/"},"KY-1275":{"credit":"Aldebaran · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1280":{"credit":"CxOxS · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1283":{"credit":"William Marnoch · CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/"},"KY-1286":{"credit":"Paulswagerman · CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/"},"KY-1287":{"credit":"Pylaryx · CC BY-SA 3.0 RO · see exact file page","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1289":{"credit":"Nmmacedo · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1291":{"credit":"Zairon · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1292":{"credit":"Swecontpict · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},"KY-1293":{"credit":"Dennis G. Jarvis · CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/"},"KY-1295":{"credit":"Tibukonn · CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/"},"KY-1296":{"credit":"Ramon DE LA FUENTE · CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/"}};
  for (const [id, item] of Object.entries(links518)) { const p=PASS112_ONLINE_PHOTO_PREVIEW[id]; if(p && !p.license_url && p.credit===item.credit) p.license_url=item.license_url; }

  // Pass519: source-checked photos and legacy attribution, retaining originals for rollback.
  const distinct519 = {"cam-pass317-019": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Space3_ManaKaasik.jpg?width=960", "url": "https://commons.wikimedia.org/wiki/File:Space3_ManaKaasik.jpg", "alt": "The paper-making area at the actual TYPA centre in Tartu (2018).", "credit": "Mana Kaasik · CC BY-SA 4.0 · Wikimedia Commons · Actual venue.", "license_url": "https://creativecommons.org/licenses/by-sa/4.0/", "representativeForDifferentPlace": false, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Space3_ManaKaasik.jpg?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Space3_ManaKaasik.jpg", "fallbackAlt": "Alternate delivery of same photograph. The paper-making area at the actual TYPA centre in Tartu (2018).", "fallbackCredit": "Mana Kaasik · CC BY-SA 4.0 · Wikimedia Commons · Actual venue.", "lastPhotoUpgradePass": 519}, "cam-pass312-046": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Barrel_of_Traditional_Balsamic_Vinegar_of_Modena.jpg?width=960", "url": "https://commons.wikimedia.org/wiki/File:Barrel_of_Traditional_Balsamic_Vinegar_of_Modena.jpg", "alt": "A historic oak balsamic-vinegar barrel at the Malpighi Vinegar Museum in Modena; illustrative of the broader regional open-house tasting experience, not a photo of the event.", "credit": "Giottotaste · CC0 1.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/publicdomain/zero/1.0/", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Barrel_of_Traditional_Balsamic_Vinegar_of_Modena.jpg?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Barrel_of_Traditional_Balsamic_Vinegar_of_Modena.jpg", "fallbackAlt": "Alternate delivery of same photograph. A historic oak balsamic-vinegar barrel at the Malpighi Vinegar Museum in Modena; illustrative of the broader regional open-house tasting experience, not a photo of the event.", "fallbackCredit": "Giottotaste · CC0 1.0 · Wikimedia Commons · Contextual photograph; see caption.", "lastPhotoUpgradePass": 519}};
  for (const [id, patch] of Object.entries(distinct519)) { if (PASS112_ONLINE_PHOTO_PREVIEW[id]) Object.assign(PASS112_ONLINE_PHOTO_PREVIEW[id], patch); }
  const credit519 = {"KY-0014": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Expo_Bloemencorso_Bollenstreek_(2023)-1.jpg?width=960", "patch": {"credit": "Sneeuwvlakte · CC BY-SA 4.0 · Wikimedia Commons", "alt": "Teylingen’s flower-covered float displayed at the 2023 Bollenstreek parade exhibition in Haarlem.", "representativeForDifferentPlace": false, "subjectCheckNeeded": false, "license_url": "https://creativecommons.org/licenses/by-sa/4.0/"}}, "KY-0015": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/King's_Day_celebration_on_a_canal_in_Amsterdam.jpg?width=960", "patch": {"credit": "Mariia Khristosenko · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption. · Source page notes personality rights.", "alt": "King’s Day celebrations along an Amsterdam canal in April 2024; not a street-market stall.", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "license_url": "https://creativecommons.org/licenses/by-sa/4.0/"}}, "KY-0017": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Memorial_Day_Remembrance_Ceremony_at_Normandy_American_Cemetery_(8431545).jpg?width=960", "patch": {"credit": "Spc. Nolan Brewer / U.S. Army · Public domain in the United States (official U.S. Army work) · Wikimedia Commons · Contextual photograph; see caption.", "alt": "The Memorial Day ceremony at Normandy American Cemetery on 26 May 2024; not a photograph of D-Day anniversary events.", "representativeForDifferentPlace": true, "subjectCheckNeeded": false}}, "KY-0019": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Afternoon_Supercar_Hill_Climb_at_2014_Goodwood_Festival_of_Speed_(14338003399).jpg?width=960", "patch": {"credit": "Michelin LIVE UK · CC BY 2.0 · Wikimedia Commons", "alt": "Supercar hill climb at the 2014 Goodwood Festival of Speed.", "representativeForDifferentPlace": false, "subjectCheckNeeded": false, "license_url": "https://creativecommons.org/licenses/by/2.0/"}}, "KY-0020": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/2024,_123176,_F-4U_Corsair,_Fairford,_F-AZYS,_USAF,_WF-19_-_9586_(53999065918).jpg?width=960", "patch": {"credit": "Jim van de Burgt · CC0 1.0 (Commons listing; embedded metadata also states CC BY 4.0) · Wikimedia Commons", "alt": "F-4U Corsair at the 2024 Royal International Air Tattoo, Fairford.", "representativeForDifferentPlace": false, "subjectCheckNeeded": false, "license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}};
  for (const [id, item] of Object.entries(credit519)) { const p=PASS112_ONLINE_PHOTO_PREVIEW[id]; if (p && p.src===item.expectedSrc) Object.assign(p,item.patch); }

// Pass521 source-verified orchard and legacy credits.
const p521={"cam-pass421-020": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Blomstring_Hesthamar.JPG?width=960", "url": "https://commons.wikimedia.org/wiki/File:Blomstring_Hesthamar.JPG", "alt": "Apple blossom at Hesthamar in Hardanger, Norway; regional context only, not the Aga Sideri farm or its tasting.", "credit": "Photo: Jarle Vines · CC BY-SA 3.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by-sa/3.0/", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Blomstring_Hesthamar.JPG?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Blomstring_Hesthamar.JPG", "fallbackAlt": "Alternate delivery of same photograph. Apple blossom at Hesthamar in Hardanger, Norway; regional context only, not the Aga Sideri farm or its tasting.", "fallbackCredit": "Photo: Jarle Vines · CC BY-SA 3.0 · Wikimedia Commons · Contextual photograph; see caption.", "lastPhotoUpgradePass": 521}};
for (const [id,p] of Object.entries(p521)) if(PASS112_ONLINE_PHOTO_PREVIEW[id]) Object.assign(PASS112_ONLINE_PHOTO_PREVIEW[id],p);
const c521={"KY-0022": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/RUD_2821_resize.JPG?width=960", "patch": {"credit": "Rutger Geerling (Rud-gr / Fotograferen.net) · CC BY-SA 3.0 · Wikimedia Commons", "license_url": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "A competitor in the 2008 World Bog Snorkelling Championship at Waen Rhydd near Llanwrtyd Wells.", "representativeForDifferentPlace": false, "subjectCheckNeeded": false}}, "KY-0024": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Gurning%20at%20The%20Eagle%20and%20Child%20-%20geograph.org.uk%20-%204493935.jpg?width=960", "patch": {"credit": "Anthony Parkes · CC BY-SA 2.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by-sa/2.0/", "alt": "Gurning at The Eagle and Child in Nether Staveley, 2015; illustrative of gurning, not the world championship.", "representativeForDifferentPlace": true, "subjectCheckNeeded": false}}, "KY-0025": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Flooded_slate_quarry_on_Easdale_-_geograph.org.uk_-_140356.jpg?width=960", "patch": {"credit": "Eileen Henderson · CC BY-SA 2.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by-sa/2.0/", "alt": "Flooded slate quarry on Easdale, looking towards Mull; venue context, not the stone-skimming competition.", "representativeForDifferentPlace": true, "subjectCheckNeeded": false}}, "KY-0027": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/K%C3%BCrbisausstellung_Ludwigsburg_2016.jpg?width=960", "patch": {"credit": "Harke · CC BY-SA 4.0 · Wikimedia Commons", "license_url": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "The 2016 pumpkin exhibition in Ludwigsburg Palace gardens.", "representativeForDifferentPlace": false, "subjectCheckNeeded": false}}};
for(const [id,x] of Object.entries(c521)){const p=PASS112_ONLINE_PHOTO_PREVIEW[id];if(p&&p.src===x.expectedSrc)Object.assign(p,x.patch);}

// Pass523: remove disputed credit and distinguish subjects; link existing explicit licences.
const p523={"KY-0251": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pisa_-_Piazza_dei_Cavalieri_Antique_Market.jpg?width=960", "url": "https://commons.wikimedia.org/wiki/File:Pisa_-_Piazza_dei_Cavalieri_Antique_Market.jpg", "alt": "The antiques market in Pisa’s Piazza dei Cavalieri; illustrates a Tuscan antiques market, not the Arezzo fair. Replaces the previous disputed-credit picture.", "credit": "Sumit Surai · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by-sa/4.0/", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Pisa_-_Piazza_dei_Cavalieri_Antique_Market.jpg?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Pisa_-_Piazza_dei_Cavalieri_Antique_Market.jpg", "fallbackAlt": "Alternate delivery of same photograph. The antiques market in Pisa’s Piazza dei Cavalieri; illustrates a Tuscan antiques market, not the Arezzo fair. Replaces the previous disputed-credit picture.", "fallbackCredit": "Sumit Surai · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.", "lastPhotoUpgradePass": 523}, "cam-pass313-026": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/KnapperAlpakkaWayraFiber.jpg?width=960", "url": "https://commons.wikimedia.org/wiki/File:KnapperAlpakkaWayraFiber.jpg", "alt": "Close-up of fleece from Wayra at Knapper Alpakka in Norway; illustrates alpaca wool, not the named Killingmo farm, shop or guided walk.", "credit": "Notnoisy · CC BY 3.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by/3.0/", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/KnapperAlpakkaWayraFiber.jpg?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:KnapperAlpakkaWayraFiber.jpg", "fallbackAlt": "Alternate delivery of same photograph. Close-up of fleece from Wayra at Knapper Alpakka in Norway; illustrates alpaca wool, not the named Killingmo farm, shop or guided walk.", "fallbackCredit": "Notnoisy · CC BY 3.0 · Wikimedia Commons · Contextual photograph; see caption.", "lastPhotoUpgradePass": 523}, "KY-0605": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Br%C3%A6ndstof_-_Skandsen_knallert.jpg?width=960", "url": "https://commons.wikimedia.org/wiki/File:Br%C3%A6ndstof_-_Skandsen_knallert.jpg", "alt": "A historic Danish Skandsen moped exhibited at the railway museum in Odense; illustrates the type of vehicle, not the Als moped ring-jousting competition.", "credit": "Leif Jørgensen · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.", "license_url": "https://creativecommons.org/licenses/by-sa/4.0/", "representativeForDifferentPlace": true, "subjectCheckNeeded": false, "fallbackSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Br%C3%A6ndstof_-_Skandsen_knallert.jpg?width=960", "fallbackUrl": "https://commons.wikimedia.org/wiki/File:Br%C3%A6ndstof_-_Skandsen_knallert.jpg", "fallbackAlt": "Alternate delivery of same photograph. A historic Danish Skandsen moped exhibited at the railway museum in Odense; illustrates the type of vehicle, not the Als moped ring-jousting competition.", "fallbackCredit": "Leif Jørgensen · CC BY-SA 4.0 · Wikimedia Commons · Contextual photograph; see caption.", "lastPhotoUpgradePass": 523}};
for(const [id,p] of Object.entries(p523)) if(PASS112_ONLINE_PHOTO_PREVIEW[id]) Object.assign(PASS112_ONLINE_PHOTO_PREVIEW[id],p);
const c523={"KY-0049": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Croatian_Flags_during_the_Statehood_Day_(2007).jpg?width=960", "patch": {"license_url": "https://creativecommons.org/licenses/by-sa/3.0/"}}, "KY-0062": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Garden_-_Chelsea_Flower_Show_2024_-_DSC02598.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0087": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Gda%C5%84sk%20Jarmark%20Dominika%C5%84ski%202011.JPG?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0112": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/The_Tribunal_de_las_Aguas_of_Valencia.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/licenses/by-sa/3.0/igo/"}}, "KY-0169": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Interior_view_-_Laeken_Royal_Greenhouses_-_Royal_Castle_of_Laeken_-_Brussels,_Belgium_-_DSC07312.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0178": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Painted%20Romanian%20Easter%20Eggs.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0201": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/View%20north%20along%20Fiskarsv%C3%A4gen.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0267": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Alcantara_canyon_5.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0273": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Vjetrenica_Cave_Inside_2024.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0286": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Giostra_del_Saracino_Arezzo_-_giugno_2026_01.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0340": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tonnenabschlagen_Wieck_am_Dar%C3%9F_2021_Schlag_und_Auslauf.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/licenses/by/4.0/"}}, "KY-0343": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/OK-GLI_Buran_Space_Shuttle_at_the_Technik_Museum_Speyer.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0452": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Giant_Panda_of_Schonbrunn_zoo..JPG?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0495": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Garden_scene_-_Alc%C3%A1zar_of_Seville%2C_Spain_-_DSC07522.JPG?width=1280", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0507": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/OutletcityMetzingen.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0550": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Gloucester%20Cathedral%20cloisters.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0566": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/German%20bunkers%20remains%20at%20Pointe%20du%20Hoc.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0573": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Muzeum_Powstania_Warszawskiego.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0579": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Schokoladenbrunnen_Schokoladenmuseum_K%C3%B6ln.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0597": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/LEGO_house_interior_stairs.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0601": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/WOV24_02_-_Interior.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0609": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Marimekko%20facility%20in%20Herttoniemi%2C%20Helsinki%2C%20Finland%2C%202020.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/licenses/by-sa/4.0/"}}, "KY-0610": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Fazer_experience.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0725": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Budapest%2C_Memento_park%2C_118.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0754": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Suomen_lasimuseo%2C_Riihim%C3%A4ki%2C_Finland_(48796909023).jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0755": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Brunberg%20factory%20shop%20interior.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0770": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/%D0%97%D0%B0%D0%BB%D0%B8%D0%B2%D0%BE%D1%82_%D0%BD%D0%B0_%D0%BA%D0%BE%D1%81%D0%BA%D0%B8%D1%82%D0%B5_%D0%BD%D0%B0_%D0%9E%D1%85%D1%80%D0%B8%D0%B4%D1%81%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0787": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/San_Ildefonso_-_Real_Fabrica_de_Cristales_de_la_Granja_007.JPG?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0795": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Forbidden%20Corner%2C%20Yorkshire%2066.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0839": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Po_stupa%C4%8Dk%C3%A1ch_k_Okienkov%C3%A9mu_vodop%C3%A1du_v_Such%C3%A9_Bel%C3%A9.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0916": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Husedalen.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0959": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Parco%20archeologico%20di%20Baia%20-%20portus%20Julius%204.jpg?width=1600", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0969": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sargan_Eight_-_Sargan_Vitasi_station.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0970": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tufahija_in_Mori%C4%87a_Han.JPG?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0973": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Central_communications_room_inside_ARK_bunker_near_Konjic.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-0978": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/BiH_Pliva_mills_1.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-1046": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/%D0%A8%D0%BA%D0%BE%D0%BB%D0%B0%20%D1%80%D1%83%D1%87%D0%BD%D0%BE%D0%B3%20%D1%82%D0%BA%D0%B0%D1%9A%D0%B0%20%28%D0%BA%D0%BB%D0%B5%D1%87%D0%B0%D0%BD%D0%B0%20%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0%29%20%D1%83%20%D0%9C%D0%B0%D0%BD%D0%B0%D0%BA%D0%BE%D0%B2%D0%BE%D1%98%20%D0%BA%D1%83%D1%9B%D0%B8%20%D1%83%20%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%D1%83%2016.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-1095": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Interior_of_Vete-Katten_on_Kungsgatan,_Stockholm,_2022.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-1154": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Istambul_-_Rahmi_M._Ko%C3%A7_Museum_-_Submarine_Main_Control_Center_-_2026-03_-_p03.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}, "KY-1181": {"expectedSrc": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Light_as_a_Feather,_artist_Kevin_O%27Dwyer,_Sculpture_in_the_Parklands,_photo_Kevin_O%27Dwyer_IMG_7361.jpg?width=960", "patch": {"license_url": "https://creativecommons.org/publicdomain/zero/1.0/"}}};
for(const [id,x] of Object.entries(c523)){const p=PASS112_ONLINE_PHOTO_PREVIEW[id];if(p&&p.src===x.expectedSrc)Object.assign(p,x.patch);}
})();
