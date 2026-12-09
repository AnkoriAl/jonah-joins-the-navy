// Sources and Bible comparisons for the Afterlives section.
// Each source note says what the source can show and what it can't.
// group: tv | record | book | navy | bible | course | culture

const NLI = 'https://www.nli.org.il/he/newspapers/';

export const sourceGroups = [
  ['tv', '1970: television and the press'],
  ['record', '1975: the LP and the press'],
  ['book', '2012: the songbook and after'],
  ['navy', 'The navy and its submarines'],
  ['bible', 'Bible and commentary'],
  ['course', 'Course readings'],
  ['culture', 'Scholarship on Israeli song and culture']
];

export const sources = {
  // 1970
  kan: {group:'tv', kind:'primary', title:'במזל כוכב: Arik Lavie and Shoshik Shani (episode 11)', meta:'Kan archive catalogue · 4 September 1970 · producer David Goldstein, director Arik Lavie, 34:56', text:'The catalogue record for the episode. Some browsers display “3.9.1970” because of a time-zone conversion; the page source stores 4 September. A catalogue date is not proof of a first performance.', href:'https://www.kan.org.il/content/archive1/vod/p-670859/s1/674606/'},
  listing70: {group:'tv', kind:'primary', title:'Television listing for Friday 4 September 1970', meta:'למרחב · 4 September 1970 · National Library of Israel', text:'Lists “במזל כוכב” for 21:30 that evening.', href:NLI+'lmrv/1970/09/04/01/article/41'},
  repeat70: {group:'tv', kind:'primary', title:'Television listing for Tuesday 8 September 1970', meta:'למרחב · 8 September 1970 · National Library of Israel', text:'Marks the Lavie and Shani episode as a repeat at 20:15. So the song was on the only channel twice in five days.', href:NLI+'lmrv/1970/09/08/01/article/64'},
  program: {group:'tv', kind:'primary', title:'The full surviving programme', meta:'YouTube upload, 2014 · the Jonah number runs from about 30:15 to 32:08', text:'Shows where the song sits inside the episode. The upload is later than the broadcast and carries rebroadcast overlays.', href:'https://www.youtube.com/watch?v=dqG-n1rUMTg&t=1815s'},
  clip: {group:'tv', kind:'primary', title:'The 1:55 clip from the 1970 programme', meta:'Arik Lavie, from the 1970 programme · later YouTube upload', text:'Opens with the refrain. Going by its on-screen subtitles, it does not include the stanza where Jonah cannot swim and volunteers. The upload date does not date the performance.', href:'https://www.youtube.com/watch?v=E4hRF0R1T-s'},
  gefen: {group:'tv', kind:'primary', title:'Dorit Gefen, “משפחה של כוכבים”', meta:'על המשמר · 11 September 1970 · p. 9', text:'The only 1970 review I found that names the song. She criticises the programme as a whole and praises Lavie’s delivery in “יונה הנביא”, even in a beat style. One critic, not an audience.', href:NLI+'ahr/1970/09/11/01/article/68'},
  boshes: {group:'tv', kind:'primary', title:'Hedda Boshes, “‘במזל כוכב’ ללא מזל”', meta:'הארץ · 6 September 1970', text:'A negative review of the episode. Praises the couple as performers, faults Lavie as director. Does not name the Jonah song.', href:NLI+'haretz/1970/09/06/01/article/40'},
  rosenblum: {group:'tv', kind:'primary', title:'Doron Rosenblum, “כוכבים נופלים למים”', meta:'דבר · 8 September 1970', text:'A negative review that calls the humour dated. Does not name the Jonah song.', href:NLI+'dav/1970/09/08/01/article/97'},
  purim: {group:'tv', kind:'primary', title:'Listing for Ralph Inbar’s Purim special, “צלם אותי”', meta:'דבר · 20 March 1970 · for Sunday 22 March, 20:35', text:'Lists Arik Lavie, Shoshik Shani, Albert Piamenta and others. Almagor later credited the song to an Inbar programme, so this is a candidate for an earlier performance. The listing and the reviews do not name the Jonah song.', href:NLI+'dav/1970/03/20/01/article/243'},
  maariv0904: {group:'tv', kind:'primary', title:'Maariv front page, 4 September 1970', meta:'מעריב · 4 September 1970 · National Library of Israel', text:'The day of the broadcast. Carries a report that the USSR is strengthening its fleet in the Mediterranean, and an advert for the Northern Command troupe’s new record, “מתנה מהים”. Read from the page image; check the wording on the page before quoting.', href:NLI+'mar/1970/09/04/01'},
  maariv0907: {group:'tv', kind:'primary', title:'Maariv front page, 7 September 1970', meta:'מעריב · 7 September 1970 · National Library of Israel', text:'Between the broadcast and the repeat: the hijacked Pan Am jumbo blown up in Cairo, and the foiled El Al hijacking.', href:NLI+'mar/1970/09/07/01'},
  maariv0906: {group:'tv', kind:'primary', title:'“לאן הערב”, Maariv, 6 September 1970, p. 15', meta:'מעריב · 6 September 1970 · National Library of Israel', text:'The entertainment listings for that week, including Itzik Manger’s Yiddish Bible songs, “חומש לידער”, on stage in Tel Aviv. Read at screenshot resolution; check on the page.', href:NLI+'mar/1970/09/06/01'},
  lehiton: {group:'tv', kind:'primary', title:'להיטון, issue 26, 4 September 1970, pp. 34–35', meta:'The pop weekly on sale the day of the broadcast', text:'Prints the Galei Tzahal and Kol Israel Hebrew top tens for that week. Neither includes the Jonah song or any song by Lavie. Two entries are light ballads about founding figures, “הבלדה על יואל משה סלומון” and “אליעזר בן יהודה”.'},
  golda: {group:'tv', kind:'primary', title:'Golda Meir’s broadcast announcing the ceasefire', meta:'7 August 1970 · Jewish Virtual Library', text:'The ceasefire on the Suez front began at midnight, 7–8 August 1970. Context before the September broadcast, not a cause of the song.', href:'https://www.jewishvirtuallibrary.org/broadcast-to-the-nation-by-prime-minister-meir'},
  dayan: {group:'tv', kind:'primary', title:'Dayan threatens to resign over ceasefire violations', meta:'JTA · 31 August 1970', text:'Within weeks of the ceasefire Israel accused Egypt of moving missile batteries forward.', href:'https://www.jta.org/archive/dayan-threatens-to-resign-from-cabinet-wants-firmer-attitude-on-cease-fire-violations'},
  arav: {group:'tv', kind:'scholarship', title:'Dan Arav on the first years of Israeli television', meta:'The Seventh Eye · 21 December 2017 · excerpt from מתים לראות', text:'Television began in May 1968; about half of households (49.7%) had a set in 1970. Another source gives 53%. It shows the medium’s reach, not this programme’s audience.', href:'https://www.the7eye.org.il/273648'},

  // 1975
  lp: {group:'record', kind:'primary', title:'Arik Lavie, דיוקן (Portrait), CBS 80747', meta:'National Library of Israel record, with sleeve · [1975] · side B, track 3, about 2:46', text:'Establishes the LP and the track’s title, “יונה הנביא”. The sleeve credits Piamenta with music and arrangement; later databases credit Alex Weiss. The recording date is not known.', href:'https://www.nli.org.il/he/items/NNL_MUSIC_AL997009938493405171/NLI'},
  hersonsky: {group:'record', kind:'primary', title:'Yossi Hersonsky, “‘דיוקן’ של אריק לביא”', meta:'מעריב · 1 July 1975 · p. 26', text:'Groups “יונה הנביא” with “דויד ויהונתן” as comic Bible songs that do not suit Lavie, hears it “בקצבי רוק”, and asks why the record has so many old songs. Shows the LP was out by this date. Says nothing about the war.', href:NLI+'mar/1975/07/01/01/article/193'},
  maariv750701: {group:'record', kind:'primary', title:'Maariv front page, 1 July 1975', meta:'מעריב · 1 July 1975 · National Library of Israel', text:'The day of the review. Includes a report that the USSR will supply six submarines to Libya. A coincidence of dates.', href:NLI+'mar/1975/07/01/01'},
  agranat: {group:'record', kind:'primary', title:'The Agranat Commission', meta:'Ministry of Defense, Yom Kippur War archive', text:'The inquiry into the 1973 war; its final report was submitted in January 1975.', href:'https://yomkipurwar.mod.gov.il/events/Pages/agrant.aspx'},
  savoy: {group:'record', kind:'primary', title:'The Savoy Hotel attack', meta:'IDF and Defense Establishment Archives', text:'On the night of 5–6 March 1975 attackers landed from the sea in Tel Aviv and seized the hotel.', href:'https://archives.mod.gov.il/sites/English/Exhibitions/Pages/The-Savoy-Hotel-Attack.aspx'},

  // 2012
  lyric: {group:'book', kind:'primary', title:'Dan Almagor, “הצוללן העברי הראשון”', meta:'Project Ben-Yehuda, from הצ׳ופצ׳יק של הקומקום (2012)', text:'The full printed lyric, posted with permission. Seven stanzas and a refrain. Its credit line names a Ralph Inbar programme of 1971; no such programme has been found, and the song is documented on television in 1970.', href:'https://benyehuda.org/read/12456'},
  publisher: {group:'book', kind:'primary', title:'הצ׳ופצ׳יק של הקומקום: the publisher’s page', meta:'Kinneret Zmora-Bitan Dvir · 12 February 2012', text:'Dates the book. It does not date the song or the extra stanza.', href:'https://www.kinbooks.co.il/hc-vpc-iq-wl-hqvmqvm-almg.html'},
  upload: {group:'book', kind:'primary', title:'The LP audio on Dan Almagor’s YouTube channel', meta:'Posted 16 March 2012 · 2:48', text:'Posted under the new title with the old one in brackets, and credits Alex Weiss as arranger. A 2012 upload, not a 2012 recording.', href:'https://www.youtube.com/watch?v=uE9T7OACcjY'},
  hacohen: {group:'book', kind:'primary', title:'Eliyahu HaCohen, “רקוויאם לארכיון הפרטי”', meta:'Speech at Beit Ariela, 1 April 2012 · חדשות בן עזר 731', text:'Describes the evening that presented the book and the YouTube channel and handed Almagor’s archive to Gnazim. It does not mention Jonah.', href:'https://hbe.mifgash.com/galron-raw/731'},

  // Navy
  jta1958: {group:'navy', kind:'primary', title:'“Israel to get first submarine from Britain today”', meta:'JTA · 9 October 1958', text:'Britain sells Israel two S-class submarines; the first becomes Tanin, which JTA glosses for its readers as “Hebrew for whale”. That is JTA’s gloss, not the meaning of the word.', href:'https://www.jta.org/archive/israel-to-get-first-submarine-from-britain-today-can-check-egypt'},
  jta1959: {group:'navy', kind:'primary', title:'“Israel’s first submarine leaves English base fully armed for combat”', meta:'JTA · 3 December 1959', text:'Tanin sails for Haifa with a volunteer crew trained in Britain.', href:'https://www.jta.org/archive/israels-first-submarine-leaves-english-base-fully-armed-for-combat'},
  amutayam: {group:'navy', kind:'scholarship', title:'The S-class submarines, Tanin and Rahav', meta:'Israeli Navy veterans’ association (amutayam)', text:'The veterans’ history of the first boats and the crews’ training in Britain.', href:'https://www.amutayam.org.il/?ArticleID=1116&CategoryID=603'},
  idf2025: {group:'navy', kind:'primary', title:'The stories behind the submarine names', meta:'Israeli Navy retrospective, idf.il · 4 December 2025', text:'Reported to say that Ben-Gurion chose Tanin and Rahav from Isaiah 51:9. I could not open the page, so I write “reportedly” and do not rely on it.', href:'https://www.idf.il/אתרי-יחידות/זרוע-הים/כל-הכתבות/2025/שמות-הצוללות/'},
  dakar: {group:'navy', kind:'primary', title:'The submarine Dakar', meta:'IDF and Defense Establishment Archives · exhibit', text:'Dakar, bought in Britain, was lost on 25 January 1968 with all 69 crew. Nothing connects the song to it.', href:'https://archives.mod.gov.il/Exhib/dakar/Pages/default.aspx'},
  gal: {group:'navy', kind:'scholarship', title:'Gal-class submarines', meta:'Navypedia', text:'Three submarines built for Israel at Barrow; Gal launched 2 December 1975. The new boats took the names Tanin and Rahav again in 1976–77.', href:'https://www.navypedia.org/ships/israel/isr_ss_gal.htm'},
  upi2012: {group:'navy', kind:'primary', title:'Israel signs for a sixth Dolphin submarine', meta:'UPI · 22 March 2012', text:'Reports the agreement signed with Germany the day before.', href:'https://www.upi.com/Top_News/World-News/2012/03/22/Barak-says-US-Israel-disagree-on-strike/UPI-98861332415401/'},
  toi2012: {group:'navy', kind:'primary', title:'A new Tanin is launched at Kiel', meta:'The Times of Israel · May 2012', text:'The navy’s fourth Dolphin, named Tanin, launched on 3 May 2012.', href:'https://www.timesofisrael.com/navys-fourth-dolphin-takes-first-swim/'},

  // Bible and commentary
  jonah: {group:'bible', kind:'primary', title:'The Book of Jonah in Hebrew', meta:'Mechon Mamre · Hebrew verse numbering (the fish is 2:1)', text:'Source of the short Hebrew quotations. English renderings on this page are my own.', href:'https://mechon-mamre.org/p/pt/pt1701.htm'},
  kings: {group:'bible', kind:'primary', title:'2 Kings 14:25', meta:'Mechon Mamre', text:'The only verse that calls Jonah son of Amittai “הנביא”. He promises Jeroboam II that Israel’s border will be restored.', href:'https://mechon-mamre.org/p/pt/pt09b14.htm'},
  isaiah: {group:'bible', kind:'primary', title:'Isaiah 51:9', meta:'Sefaria', text:'Names Rahav and Tanin together as sea monsters God defeated. Neither name appears in Jonah.', href:'https://www.sefaria.org/Isaiah.51.9-10'},
  pre: {group:'bible', kind:'primary', title:'Pirkei de-Rabbi Eliezer 10', meta:'Sefaria', text:'The midrash furnishes the fish: Jonah enters it like a great synagogue, its eyes are like windows, and a pearl gives him light. A precedent, not a proven influence on Almagor.', href:'https://www.sefaria.org/Pirkei_DeRabbi_Eliezer.10'},
  bob: {group:'bible', kind:'scholarship', title:'Steven Bob, Go to Nineveh: Medieval Jewish Commentaries on the Book of Jonah', meta:'Course reading, week 4 · Rashi p. 10; Ibn Ezra pp. 28, 38; Radak pp. 51, 61', text:'Rashi on 2:1: the first fish was roomy, so Jonah did not pray until he was moved into a cramped one (p. 10). Ibn Ezra reads “pick me up and throw me into the sea” (1:12) as a wish to die (p. 28; I cite only that first clause, since translations of the next sentence differ), and says of the kikayon that nobody knows what it is and there is no need to know (p. 38). Radak reads וימן as an assignment and cites Pirkei de-Rabbi Eliezer: the fish was appointed from the sixth day of creation (p. 51); on 4:6 he quotes Rabbah bar bar Hannah claiming to have seen a kikayon (p. 61).', href:'https://jtsa.instructure.com/courses/4435/files/554900?wrap=1'},

  // Course readings
  millar: {group:'course', kind:'scholarship', title:'Suzanna Millar, “Animals in the Book of Jonah”', meta:'Course preprint, week 8 · pp. 3–4', text:'Where a reader expects a Leviathan or Tannin, Jonah gives a plain fish: “the monstrous is replaced with the mundane” (p. 3). On וימן as appointment (p. 4, with her caveat).', href:'https://www.research.ed.ac.uk/en/publications/animals-in-the-book-of-jonah'},
  cooper: {group:'course', kind:'scholarship', title:'Alan Cooper, “In Praise of Divine Caprice: The Significance of the Book of Jonah”', meta:'In Among the Prophets, ed. P. R. Davies and D. J. A. Clines (JSOT Press, 1993), 144–163 · course reading', text:'Argues that God’s last line, 4:11, can be read as a statement, “As for me, I do not care about Nineveh”, and prefers that reading in light of Nahum (p. 158). The book itself gives no grounds for choosing, since it simply ends.', href:'https://jtsa.instructure.com/courses/4435/files/554906?wrap=1'},
  sherwood: {group:'course', kind:'scholarship', title:'Yvonne Sherwood, “Cross-Currents in the Book of Jonah”', meta:'Biblical Interpretation 6, no. 1 (1998): 49–79 · course reading, week 3', text:'Calls the furnished fish of Pirkei de-Rabbi Eliezer “a Judaised version of Captain Nemo” (p. 65). A parallel to the song, not a source for it.', href:'https://doi.org/10.1163/156851598X00228'},
  cogan: {group:'course', kind:'scholarship', title:'Mordechai Cogan, “The Book of Jonah”', meta:'TheTorah.com, 2024 · course reading, week 2', text:'Calls the Jonah of 2 Kings “the jingoistic prophet” of border expansion (course PDF, p. 7) and reads the book as recasting him. An essay, not peer-reviewed.', href:'https://jtsa.instructure.com/courses/4435/files/554907?wrap=1'},
  marcus: {group:'course', kind:'scholarship', title:'David Marcus, From Balaam to Jonah, ch. 7', meta:'Course reading, week 2 · pp. 152, 157', text:'Notes that the book never calls Jonah a prophet (p. 152), and that despite his reluctance he “meets with huge success” (p. 157).', href:'https://jtsa.instructure.com/courses/4435/files/554919?wrap=1'},
  boase: {group:'course', kind:'scholarship', title:'Elizabeth Boase and Sarah Agnew, “Whispered in the Sound of Silence”', meta:'The Bible and Critical Theory 12, no. 1 (2016): 4–22 · course reading, week 6', text:'Criticise readings that fill the book’s silences with comfort (pp. 16–19). I use them to ask what the song’s cheerful ending leaves out.', href:'https://jtsa.instructure.com/courses/4435/files/554910?wrap=1'},
  band: {group:'course', kind:'scholarship', title:'Arnold J. Band, “Swallowing Jonah: The Eclipse of Parody”', meta:'Prooftexts 10, no. 2 (1990): 177–195', text:'Reads Jonah as parody; Jonah is “nominally a prophet” (p. 192), and the book makes worn images literal (p. 187). Band is reported to have been Almagor’s doctoral adviser at UCLA, but the article does not mention him, and I don’t suggest any influence.', href:'https://www.jstor.org/stable/20689271'},

  // Israeli song and culture
  cohn: {group:'culture', kind:'scholarship', title:'Naomi Cohn Zentner, “Singing the Bible with a Modern Inflection”', meta:'Journal of Synagogue Music 34 (2009): 171–97 · on Dr. Enlow’s recommendation', text:'Classes this song among “lighthearted songs” that relocate Bible stories “with good humor” to the military (pp. 180–181). Her date for the song, 1968, has no source, and her plot summary is loose, so I use her only for the classification.'},
  priel: {group:'culture', kind:'scholarship', title:'Yosef Priel, “שירת התנ״ך של יורם טהרלב”', meta:'מחקרי גבעה ד (תשע״ו–תשע״ז): 169–201 · on Dr. Enlow’s recommendation', text:'The Navy troupe’s 1969 “אנשי הדממה” makes Jonah the frogmen’s amulet (pp. 175–176); its humour is “full of hints of admiration” (p. 177). He does not discuss Almagor’s Jonah.'},
  regev: {group:'culture', kind:'scholarship', title:'Motti Regev and Edwin Seroussi, Popular Music and National Culture in Israel', meta:'University of California Press, 2004 · on Dr. Enlow’s recommendation', text:'Troupe humour as “gentle satire … never actually rebellion” (p. 97); the Navy troupe as band of the year in 1970 (p. 105); the troupes after 1973 (p. 109). They do not mention this song. (They date Israeli television to 1969; it began on 2 May 1968.)', href:'https://www.ucpress.edu/books/popular-music-and-national-culture-in-israel/paper'},
  seroussi: {group:'culture', kind:'scholarship', title:'Edwin Seroussi, “Nostalgic Soundscapes: The Future of Israel’s Sonic Past”', meta:'Israel Studies 19, no. 2 (2014): 35–50 · on Dr. Enlow’s recommendation', text:'Describes Almagor and Eliyahu HaCohen’s TV series “שרתי לך ארצי” (1974–77) as “tinted with sonic and visual nostalgia” (p. 41).', href:'https://muse.jhu.edu/article/543629'},
  zs: {group:'culture', kind:'scholarship', title:'Yair Zakovitch and Avigdor Shinan, ספר יונה: פירוש ישראלי חדש', meta:'2015 · pp. 19, 31–32', text:'Israeli seafaring took names and terms from Jonah (p. 19). Names this song, as a “זמר קל” called “יונה הנביא”, for its Tarshish joke (p. 31). On the wordplay חִשְּׁבָה / לְהִשָּׁבֵר (p. 32).'},
  gavriely: {group:'culture', kind:'scholarship', title:'Dalia Gavriely-Nuri, “המלחמה היפה”', meta:'תרבות דמוקרטית 11 (2007): 51–76', text:'In Israeli culture of 1967–73, taking part in war was presented as hard currency that could be converted in civilian life (p. 52). She writes about war, not service in general; applying her to the song’s ending is my step.', href:'https://www.jstor.org/stable/24143597'},
  rosenthal: {group:'culture', kind:'scholarship', title:'Ruvik Rosenthal on “הלך להביא”', meta:'Rav-Milim blog, 26 February 2015; his 2005 slang dictionary', text:'Glosses the phrase as old slang for “died”, from the Arabic “ראח יג׳יב”, and quotes this song as the example. Older dictionaries (1965, 1972) list “vanished” and “died”; I saw those only as snippets.', href:'https://blog.ravmilim.co.il/2015/02/26/רוביק-רוזנטל-מן-הון-להון-הוא-יצא-גבר/'},
  church: {group:'culture', kind:'primary', title:'W. C. Church, The Life of John Ericsson, vol. 2', meta:'1890 · chapter “Jonah the First Submarine Navigator”', text:'Shows the Jonah-as-submarine joke in English print eighty years before the song. No Hebrew version before 1970 has been found, and nothing shows Almagor knew this one.', href:'https://archive.org/details/lifeofjohnericss02chur'}
};

// Five places to set the song beside the book.
export const passages = {
  call: {
    name: 'Tarshish becomes a ship', ref: 'Jonah 1:1–3',
    he: 'וַיָּקָם יוֹנָה לִבְרֹחַ תַּרְשִׁישָׁה מִלִּפְנֵי יְהוָה', en: 'Jonah got up to flee to Tarshish, away from the LORD.',
    bible: 'God sends Jonah to Nineveh. He gets up and runs the other way, toward Tarshish, and pays his fare on a ship.',
    song: 'Jonah enlists in the navy, takes a seamanship course, gets a rank and boards a destroyer called “אח״י תרשיש”, INS Tarshish.',
    change: 'The place he fled to becomes the name of the ship he serves on. JPS renders 1:3 as fleeing “from the LORD’s service”. In the song, flight from service becomes enlistment.',
    lens: 'Zakovitch and Shinan list Tarshish among the names Israeli seafaring took from Jonah, and cite this song for the joke (pp. 19, 31).',
    sources: ['jonah', 'zs']
  },
  sea: {
    name: 'The sailors disappear', ref: 'Jonah 1:4–15',
    he: 'וְהָאֳנִיָּה חִשְּׁבָה לְהִשָּׁבֵר', en: 'And the ship thought it would break apart.',
    bible: 'A storm. The sailors pray and cast lots; Jonah sleeps below deck. He tells them to throw him in. They try to row back to land first, then throw him.',
    song: 'The song keeps the book’s words for the ship, “חִשְּׁבָה לְהִשָּׁבֵר”. Jonah is asleep in a corner, and a big wave washes him overboard.',
    change: 'The lots, the sailors’ prayers, their argument and Jonah’s request are gone. Nobody decides anything. A wave does it.',
    lens: 'Ibn Ezra reads Jonah’s request at 1:12 as a wish to die (Bob, p. 28). The song’s Jonah makes no offer at all. Zakovitch and Shinan point out the wordplay in חִשְּׁבָה / לְהִשָּׁבֵר (p. 32).',
    sources: ['jonah', 'bob', 'zs']
  },
  fish: {
    name: 'The fish becomes equipment', ref: 'Jonah 2:1–11',
    he: 'וַיְמַן יְהוָה דָּג גָּדוֹל לִבְלֹעַ אֶת־יוֹנָה', en: 'And the LORD appointed a great fish to swallow Jonah.',
    bible: 'God appoints the fish. Jonah is inside for three days and three nights and prays a psalm that never mentions the fish. At God’s word the fish spits him out.',
    song: 'The navy buys a giant fish in England. Jonah hangs a hammock between the spleen and the kidneys, oils the liver, fires a torpedo by pulling the large intestine and uses the throat as a periscope.',
    change: 'The book gives a prayer and no interior. The song gives an interior and no prayer.',
    lens: 'Pirkei de-Rabbi Eliezer 10 already furnishes the fish, with window-like eyes and a pearl for light; Sherwood calls it “a Judaised version of Captain Nemo” (p. 65). Millar: “the monstrous is replaced with the mundane” (p. 3). Rashi on 2:1: the first fish was so roomy that Jonah did not pray until God moved him into a cramped one (Bob, p. 10).',
    sources: ['jonah', 'pre', 'sherwood', 'millar', 'bob']
  },
  city: {
    name: 'Nineveh becomes a port', ref: 'Jonah 3:1–10',
    he: 'עוֹד אַרְבָּעִים יוֹם וְנִינְוֵה נֶהְפָּכֶת', en: 'Forty more days, and Nineveh will be overturned.',
    bible: 'Five words of prophecy. The whole city fasts, from the king to the animals, and God relents.',
    song: 'Jonah looks through the periscope and steers to the port of Nineveh “בְּבִטָּחוֹן”, with confidence. The song says nothing about the city’s people.',
    change: 'The jump from 2:11 to 3:1 leaves a large gap in the text: how did he get to Nineveh, and where did he land? The song fills that gap with navigation, and drops the city’s repentance.',
    lens: 'Marcus notes that the book’s Jonah, for all his reluctance, “meets with huge success” (p. 157). The song’s success is getting there.',
    sources: ['jonah', 'marcus'],
    limit: 'The song mentions a torpedo and later Nineveh. It does not say that Nineveh is attacked.'
  },
  plant: {
    name: 'The kikayon becomes a research topic', ref: 'Jonah 4:6–11',
    he: 'וַאֲנִי לֹא אָחוּס עַל־נִינְוֵה הָעִיר הַגְּדוֹלָה', en: 'And should I not care about Nineveh, that great city?',
    bible: 'God appoints a kikayon to shade Jonah, then a worm that kills it. Jonah wants to die. God asks whether he should not care about a city of 120,000 people and many animals. Jonah does not answer.',
    song: 'After a commendation, “צוללן מספר אחת”, Jonah is discharged and goes to the Technion to research kikayon plants.',
    change: 'The plant that leads to God’s question becomes a field of study, and the question is gone.',
    lens: 'Boase and Agnew criticise readings that fill the book’s silences with comfort (pp. 16–19). Ibn Ezra on 4:6: nobody knows what the kikayon is, and there is no need to know (Bob, p. 38).',
    sources: ['jonah', 'boase', 'bob']
  }
};

export const videos = {
  clip: {id:'E4hRF0R1T-s', title:'Arik Lavie, “יונה הנביא” (the 1970 clip)', note:'1:55. Footage from “במזל כוכב”, catalogued as broadcast on 4 September 1970. This is a later upload, not the broadcast itself.', url:'https://www.youtube.com/watch?v=E4hRF0R1T-s'},
  program: {id:'dqG-n1rUMTg', start:1815, title:'The song inside the full 1970 programme', note:'The Jonah number starts at about 30:15 and ends at about 32:08. The upload carries later rebroadcast overlays.', url:'https://www.youtube.com/watch?v=dqG-n1rUMTg&t=1815s'},
  upload: {id:'uE9T7OACcjY', title:'The LP audio, as Almagor posted it in 2012', note:'Posted 16 March 2012, 2:48, under the new title. A 2012 upload of the record, not a new recording.', url:'https://www.youtube.com/watch?v=uE9T7OACcjY'}
};
