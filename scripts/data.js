// Data Lengkap Doa dan Zikir dari Kitab Hisnul Muslim (132 Doa & Zikir)
const doaData = [
  {
    id: 1,
    title: "Zikir Bangun Tidur",
    source: "HR. Bukhari & Muslim",
    arabic: "الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
    latin: "Alḥamdulillāhillażī aḥyānā ba'da mā amātanā wa ilaihin-nusyūr.",
    meaning: "Segala puji bagi Allah yang menghidupkan kami setelah kami dimatikan oleh-Nya, dan hanya kepada-Nyalah kami dibangkitkan."
  },
  {
    id: 2,
    title: "Doa Memakai Pakaian",
    source: "HR. Abu Daud, Tirmidzi & Ibnu Majah",
    arabic: "الحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا (الثَّوْبَ) وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    latin: "Alḥamdulillāhillażī kasānī hāżā (aṡ-ṡauba) wa razaqanīhi min gairi ḥawlin minnī wa lā quwwah.",
    meaning: "Segala puji bagi Allah yang telah memberikan pakaian ini kepadaku sebagai rezeki dari-Nya tanpa daya dan kekuatan dariku."
  },
  {
    id: 3,
    title: "Doa Memakai Pakaian Baru",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "اللَّهُمَّ لَكَ الحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ",
    latin: "Allāhumma lakal-ḥamdu anta kasautanīhi. As`aluka min khairihi wa khairi mā ṣuni'a lahu, wa a'ūżubika min syarrihi wa syarri mā ṣuni'a lahu.",
    meaning: "Ya Allah, hanya milik-Mu segala pujian. Engkaulah yang telah memberikannya kepadaku. Aku memohon kepada-Mu kebaikannya dan kebaikan tujuan pembuatannya. Dan aku berlindung kepada-Mu dari keburukannya dan keburukan tujuan pembuatannya."
  },
  {
    id: 4,
    title: "Doa Untuk Orang Yang Memakai Pakaian Baru",
    source: "HR. Abu Daud & Ibnu Majah",
    arabic: "تُبْلِي وَيُخْلِفُ اللهُ تَعَالَى / اِلْبَسْ جَدِيدًا، وَعِشْ حَمِيدًا، وَمُتْ شَهِيدًا",
    latin: "Tublī wa yukhlifullāhu ta'ālā. / Ilbas jadīdan wa 'isy ḥamīdan wa mut syahīdan.",
    meaning: "Kenakanlah sampai lusuh, semoga Allah Ta'ala memberikan gantinya kepadamu. / Semoga engkau memakai pakaian baru, hidup mulia, dan mati syahid."
  },
  {
    id: 5,
    title: "Doa Melepas Pakaian",
    source: "HR. Tirmidzi",
    arabic: "بِسْمِ اللهِ",
    latin: "Bismillāh.",
    meaning: "Dengan nama Allah."
  },
  {
    id: 6,
    title: "Doa Masuk Toilet",
    source: "HR. Bukhari & Muslim",
    arabic: "[بِسْمِ اللهِ] اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الخُبْثِ وَالخَبَائِثِ",
    latin: "[Bismillāh] allāhumma innī a'ūżubika minal-khubuṡi wal-khabā`iṡ.",
    meaning: "[Dengan nama Allah]. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari setan laki-laki dan perempuan."
  },
  {
    id: 7,
    title: "Doa Keluar Dari Toilet",
    source: "HR. Abu Daud, Tirmidzi & Ibnu Majah",
    arabic: "غُفْرَانَكَ",
    latin: "Gufrānaka.",
    meaning: "Aku memohon ampunan-Mu, Ya Allah."
  },
  {
    id: 8,
    title: "Zikir Sebelum Wudu",
    source: "HR. Abu Daud & Ibnu Majah",
    arabic: "بِسْمِ اللهِ",
    latin: "Bismillāh.",
    meaning: "Dengan nama Allah."
  },
  {
    id: 9,
    title: "Zikir Setelah Berwudu",
    source: "HR. Muslim & Tirmidzi",
    arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ المُتَطَهِّرِينَ",
    latin: "Asyhadu allā ilāha illallāh waḥdahū lā syarīka lahu, wa asyhadu anna muḥammadan 'abduhū wa rasūluh. Allāhummaj-'alnī minat-tawwābīna waj-'alnī minal-mutaṭahhirīn.",
    meaning: "Aku bersaksi tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, dan Muhammad hamba serta utusan-Nya. Ya Allah, jadikanlah aku golongan orang yang bertobat dan menyucikan diri."
  },
  {
    id: 10,
    title: "Zikir Ketika Keluar Rumah",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "بِسْمِ اللهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Bismillāh, tawakkaltu 'alallāh, wa lā ḥawla wa lā quwwata illā billāh.",
    meaning: "Dengan nama Allah, aku bertawakal kepada Allah, dan tiada daya serta upaya kecuali dengan pertolongan Allah."
  },
  {
    id: 11,
    title: "Zikir Ketika Masuk Rumah",
    source: "HR. Abu Daud",
    arabic: "بِسْمِ اللهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    latin: "Bismillāhi walajnā, wa bismillāhi kharajnā, wa 'alallāhi rabbinā tawakkalnā.",
    meaning: "Dengan nama Allah kami masuk, dan dengan nama Allah kami keluar. Serta hanya kepada Allah, Tuhan kami, kami bertawakal."
  },
  {
    id: 12,
    title: "Doa Pergi ke Masjid",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا، وَمِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ شِمَالِي نُورًا، وَمِنْ أَمَامِي نُورًا، وَمِنْ خَلْفِي نُورًا، وَاجْعَلْ فِي نَفْسِي نُورًا، وَأَعْظِمْ لِي نُورًا",
    latin: "Allāhumma-j'al fī qalbī nūran, wa fī lisānī nūran, wa fī sam'ī nūran, wa fī baṣarī nūran, wa min fauqī nūran, wa min taḥtī nūran, wa 'an yamīnī nūran, wa 'an syimālī nūran, wa min amāmī nūran, wa min khalfī nūran, wa-j'al fī nafsī nūran, wa a'ẓim lī nūran.",
    meaning: "Ya Allah, jadikanlah di dalam hatiku cahaya, pada lisanku cahaya, dalam pendengaranku cahaya, pada penglihatanku cahaya, dari atasku cahaya, dari bawahku cahaya, dari kananku cahaya, dari kiriku cahaya, dari depanku cahaya, dari belakangku cahaya, jadikanlah pada jiwaku cahaya, dan agungkanlah cahaya untukku."
  },
  {
    id: 13,
    title: "Doa Masuk Masjid",
    source: "HR. Abu Daud & Muslim",
    arabic: "أَعُوذُ بِاللَّهِ العَظِيمِ، وَبِوَجْهِهِ الكَرِيمِ، وَسُلْطَانِهِ القَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ. بِسْمِ اللهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    latin: "A'ūżu billāhil-'aẓīm, wa biwajhihil-karīm, wa sulṭānihil-qadīm, minasy-syaiṭānir-rajīm. Bismillāh, allāhummaf-taḥ lī abwāba raḥmatik.",
    meaning: "Aku berlindung kepada Allah Yang Maha Agung, dengan wajah-Nya yang Mulia, dan kekuasaan-Nya yang abadi dari setan yang terkutuk. Bismillah, Ya Allah bukakanlah untukku pintu-pintu rahmat-Mu."
  },
  {
    id: 14,
    title: "Doa Keluar Masjid",
    source: "HR. Muslim & Ibnu Majah",
    arabic: "بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "Bismillāh, waṣ-ṣalātu was-salāmu 'alā rasūlillāh. Allāhumma innī as`aluka min faḍlik, allāhumma-'ṣimnī minasy-syaiṭānir-rajīm.",
    meaning: "Dengan nama Allah, selawat dan salam semoga tercurahkan kepada Rasulullah. Ya Allah, sesungguhnya aku memohon sebagian dari karunia-Mu. Ya Allah, lindungilah aku dari setan yang terkutuk."
  },
  {
    id: 15,
    title: "Zikir Azan",
    source: "HR. Bukhari & Muslim",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ / رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالإِسْلَامِ دِينًا",
    latin: "Lā ḥawla wa lā quwwata illā billāh. / Raḍītu billāhi rabban, wa bi-Muḥammadin rasūlan, wa bil-islāmi dīnā.",
    meaning: "Tidak ada daya dan upaya kecuali dengan pertolongan Allah (menjawab Hayya 'alash-shalah/falah). / Aku rida Allah sebagai Tuhanku, Muhammad sebagai rasul, dan Islam sebagai agamaku."
  },
  {
    id: 16,
    title: "Doa Iftitah",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالمَغْرِبِ، اللَّهُمَّ نَقْنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالمَاءِ وَالبَرَدِ",
    latin: "Allāhumma bā'id bainī wa baina khaṭāyāya kamā bā'adta bainal-masyriqi wal-magrib. Allāhumma naqqinī min khaṭāyāya kamā yunaqqas-ṡaubul-abyaḍu minad-danas. Allāhummag-silnī min khaṭāyāya biṡ-ṡalji wal-mā`i wal-barad.",
    meaning: "Ya Allah, jauhkanlah antaraku dan kesalahan-kesalahanku sebagaimana Engkau menjauhkan antara timur dan barat. Ya Allah, bersihkanlah aku dari kesalahan-kesalahanku sebagaimana baju putih dibersihkan dari kotoran. Ya Allah, cucilah aku dari kesalahan-kesalahanku dengan salju, air, dan embun."
  },
  {
    id: 17,
    title: "Doa Ketika Rukuk",
    source: "HR. Abu Daud, Tirmidzi & Muslim",
    arabic: "سُبْحَانَ رَبِّيَ العَظِيمِ (ثَلَاثَ مَرَّاتٍ)",
    latin: "Subḥāna rabbiyal-'aẓīm (3x).",
    meaning: "Maha Suci Tuhanku Yang Maha Agung (dibaca 3 kali)."
  },
  {
    id: 18,
    title: "Doa Bangkit Dari Rukuk",
    source: "HR. Bukhari",
    arabic: "رَبَّنَا وَلَكَ الحَمْدُ، حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    latin: "Rabbanā walakal-ḥamdu ḥamdan kaṡīran ṭayyiban mubārakan fīh.",
    meaning: "Wahai Tuhan kami, bagi-Mu segala puji, pujian yang banyak, baik, serta penuh berkah di dalamnya."
  },
  {
    id: 19,
    title: "Doa Ketika Sujud",
    source: "HR. Abu Daud, Tirmidzi & Muslim",
    arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى (ثَلَاثَ مَرَّاتٍ)",
    latin: "Subḥāna rabbiyal-a'lā (3x).",
    meaning: "Maha Suci Tuhanku Yang Maha Tinggi (dibaca 3 kali)."
  },
  {
    id: 20,
    title: "Doa Duduk Di Antara Dua Sujud",
    source: "HR. Abu Daud & Ibnu Majah",
    arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي. اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَاجْبُرْنِي، وَعَافِنِي، وَارْزُقْنِي",
    latin: "Rabbigfir lī, rabbigfir lī. Allāhummagfir lī warḥamnī wahdinī wajburnī wa 'āfinī warzuqnī.",
    meaning: "Wahai Tuhanku ampunilah aku. Ya Allah, ampuni aku, rahmati aku, berilah aku petunjuk, cukupkanlah kekuranganku, berikanlah keselamatan kepadaku, dan karuniakanlah rezeki kepadaku."
  },
  {
    id: 21,
    title: "Doa Sujud Tilawah",
    source: "HR. Abu Daud, Tirmidzi & Ibnu Majah",
    arabic: "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ، فَتَبَارَكَ اللهُ أَحْسَنُ الخَالِقِينَ",
    latin: "Sajada wajhīya lillażī khalaqahu wa syaqqa sam'ahu wa baṣarahu bi ḥawlihi wa quwwatih, fatabārakallāhu aḥsanul-khāliqīn.",
    meaning: "Wajahku bersujud kepada Tuhan yang telah menciptakannya, yang memberikannya pendengaran dan penglihatan dengan daya dan kekuatan-Nya. Mahasuci Allah, Pencipta yang paling baik."
  },
  {
    id: 22,
    title: "Zikir Tasyahud",
    source: "HR. Bukhari & Muslim",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    latin: "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt, as-salāmu 'alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh, as-salāmu 'alainā wa 'alā 'ibādillāhiṣ-ṣāliḥīn, asyhadu allā ilāha illallāh wa asyhadu anna muḥammadan 'abduhū wa rasūluh.",
    meaning: "Segala penghormatan, selawat, dan kebaikan hanya milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tercurah kepadamu wahai Nabi. Semoga keselamatan tercurah kepada kami dan hamba-hamba Allah yang saleh. Aku bersaksi tiada tuhan selain Allah dan Muhammad hamba serta utusan-Nya."
  },
  {
    id: 23,
    title: "Selawat Kepada Nabi Setelah Tasyahud",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    latin: "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallaita 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd. Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
    meaning: "Ya Allah, berilah selawat kepada Muhammad dan keluarga Muhammad sebagaimana Engkau telah memberi selawat kepada Ibrahim dan keluarga Ibrahim, sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, berkahilah Muhammad dan keluarga Muhammad sebagaimana Engkau telah memberkahi Ibrahim dan keluarga Ibrahim, sesungguhnya Engkau Maha Terpuji lagi Maha Mulia."
  },
  {
    id: 24,
    title: "Doa Setelah Tasyahud Akhir Sebelum Salam",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، وَمِنْ عَذَابِ جَهَنَّمَ، وَمِنْ فِتْنَةِ المَحْيَا وَالمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ المَسِيحِ الدَّجَّالِ",
    latin: "Allāhumma innī a'ūżubika min 'ażābil-qabri, wa min 'ażābi jahannam, wa min fitnatil-maḥyā wal-mamāt, wa min syarri fitnatil-masīḥid-dajjāl.",
    meaning: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari siksa kubur, dari siksa neraka Jahanam, dari fitnah kehidupan dan kematian, dan dari keburukan fitnah Al-Masih Ad-Dajjal."
  },
  {
    id: 25,
    title: "Zikir Setelah Salam",
    source: "HR. Muslim",
    arabic: "أَسْتَغْفِرُ اللهَ (ثَلَاثًا)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الجَلَالِ وَالإِكْرَامِ",
    latin: "Astagfirullāh (3x). Allāhumma antas-salām, wa minkas-salām, tabārakta yā żal-jalāli wal-ikrām.",
    meaning: "Aku memohon ampun kepada Allah (tiga kali). Ya Allah, Engkaulah Maha Damai, dan dari-Mu keselamatan, Maha Suci Engkau wahai Tuhan Pemilik Keagungan dan Kemuliaan."
  },
  {
    id: 26,
    title: "Doa Salat Istikharah",
    source: "HR. Bukhari",
    arabic: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ العَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الغُيُوبِ...",
    latin: "Allāhumma innī astakhīruka bi 'ilmika, wa astaqdiruka bi qudratika, wa as`aluka min faḍlikal-'aẓīm, fa innaka taqdiru wa lā aqdir, wa ta'lamu wa lā a'lam, wa anta 'allāmul-guyūb...",
    meaning: "Ya Allah, sesungguhnya aku memohon petunjuk pilihan kepada-Mu dengan ilmu-Mu, memohon kemampuan dengan kekuasaan-Mu, dan memohon dari karunia-Mu yang agung, sesungguhnya Engkau Maha Kuasa dan aku tidak berdaya, Engkau Maha Mengetahui dan aku tidak mengetahui, dan Engkaulah Maha Mengetahui segala yang gaib..."
  },
  {
    id: 27,
    title: "Zikir Pagi dan Petang",
    source: "HR. Abu Daud, Tirmidzi & Muslim",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāh waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai`in qadīr.",
    meaning: "Kami telah memasuki pagi hari dan kerajaan hanya milik Allah, segala puji bagi Allah, tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, milik-Nya kerajaan dan milik-Nya segala pujian, dan Dia Maha Kuasa atas segala sesuatu."
  },
  {
    id: 28,
    title: "Zikir Sebelum Tidur",
    source: "HR. Bukhari & Muslim",
    arabic: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
    latin: "Bismika rabbī waḍa'tu janbī, wa bika arfa'uh. Fa in amsakta nafsī farḥamhā, wa in arsaltahā faḥfaẓhā bimā taḥfaẓu bihī 'ibādakaṣ-ṣāliḥīn.",
    meaning: "Dengan nama-Mu wahai Tuhanku, aku meletakkan lambungku dan dengan nama-Mu aku mengangkatnya. Jika Engkau menahan jiwaku maka rahmatilah ia, dan jika Engkau melepaskannya maka jagalah ia sebagaimana Engkau menjaga hamba-hamba-Mu yang saleh."
  },
  {
    id: 29,
    title: "Doa Ketika Terbangun Di Malam Hari",
    source: "HR. Bukhari",
    arabic: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللهِ، وَالحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Lā ilāha illallāh waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamd, wa huwa 'alā kulli syai`in qadīr, subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥawla wa lā quwwata illā billāh.",
    meaning: "Tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, milik-Nya kerajaan dan milik-Nya pujian, dan Dia Maha Kuasa atas segala sesuatu. Maha Suci Allah, segala puji bagi Allah, tiada tuhan selain Allah, Allah Maha Besar, dan tiada daya serta upaya kecuali dengan pertolongan Allah."
  },
  {
    id: 30,
    title: "Doa Ketika Merasa Takut Dan Khawatir Saat Terbangun",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ",
    latin: "A'ūżu bi kalimātillāhit-tāmmāti min gaḍabihi wa 'iqābihi, wa syarri 'ibādihi, wa min hamazātisy-syayāṭīni wa an yaḥḍurūn.",
    meaning: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari murka dan siksa-Nya, dari kejahatan hamba-hamba-Nya, serta dari bisikan setan dan agar mereka tidak mendekatiku."
  },
  {
    id: 31,
    title: "Tindakan Ketika Bermimpi Buruk",
    source: "HR. Muslim",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ وَمِنْ شَرِّ مَا رَأَيْتُ",
    latin: "A'ūżu billāhi minasy-syaiṭānir-rajīmi wa min syarri mā ra`aitu.",
    meaning: "Aku berlindung kepada Allah dari setan yang terkutuk dan dari keburukan apa yang aku lihat dalam mimpi (meniup ke kiri 3 kali, memohon perlindungan, dan membalik posisi tidur)."
  },
  {
    id: 32,
    title: "Doa Qunut Witir",
    source: "HR. Abu Daud, Tirmidzi & Nasa'i",
    arabic: "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، إِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، [وَلَا يَعِزُّ مَنْ عَادَيْتَ]، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
    latin: "Allāhumma-hdinī fīman hadait, wa 'āfinī fīman 'āfait, wa tawallanī fīman tawallait, wa bārik lī fīmā a'ṭait, wa qinī syarra mā qaḍait, fa innaka taqḍī wa lā yuqḍā 'alaik, innahū lā yażillu man wālait, [wa lā ya'izzu man 'ādait], tabārakta rabbanā wa ta'ālait.",
    meaning: "Ya Allah, berilah aku petunjuk bersama orang-orang yang Engkau beri petunjuk, berilah aku keselamatan bersama orang-orang yang Engkau beri keselamatan, dan peliharalah aku bersama orang-orang yang Engkau pelihara. Berkahilah apa yang Engkau berikan kepadaku, dan lindungilah aku dari keburukan takdir-Mu. Sesungguhnya Engkau yang menetapkan dan tiada yang dapat menetapkan atas-Mu. Sesungguhnya tidak akan terhina orang yang Engkau lindungi dan tidak akan mulia orang yang Engkau musuhi. Maha Berkah Engkau wahai Tuhan kami dan Maha Tinggi."
  },
  {
    id: 33,
    title: "Zikir Setelah Salam Witir",
    source: "HR. Abu Daud & Nasa'i",
    arabic: "سُبْحَانَ المَلِكِ القُدُّوسِ (ثَلَاثَ مَرَّاتٍ)",
    latin: "Subḥānal-malikil-quddūs (3x).",
    meaning: "Maha Suci Allah Raja Yang Maha Suci (dibaca tiga kali, dan memanjangkan serta mengeraskan suara pada bacaan ketiga)."
  },
  {
    id: 34,
    title: "Doa Ketika Gundah dan Sedih",
    source: "HR. Bukhari",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الهَمِّ وَالحَزَنِ، وَالعَجْزِ وَالكَسَلِ، وَالبُخْلِ وَالجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    latin: "Allāhumma innī a'ūżubika minal-hammi wal-ḥazan, wal-'ajzi wal-kasali, wal-bukhli wal-jubni, wa ḍala'id-daini wa galabatir-rijāl.",
    meaning: "Ya Allah, aku berlindung kepada-Mu dari rasa gundah dan sedih, sifat lemah dan malas, sifat bakhil dan pengecut, lilitan utang, serta penguasaan orang lain."
  },
  {
    id: 35,
    title: "Doa Ketika Menghadapi Kesulitan",
    source: "HR. Bukhari & Muslim",
    arabic: "لَا إِلَهَ إِلَّا اللهُ العَظِيمُ الحَلِيمُ، لَا إِلَهَ إِلَّا اللهُ رَبُّ العَرْشِ العَظِيمِ، لَا إِلَهَ إِلَّا اللهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الأَرْضِ وَرَبُّ العَرْشِ الكَرِيمِ",
    latin: "Lā ilāha illallāhul-'aẓīmul-ḥalīm, lā ilāha illallāhu rabbul-'arsyil-'aẓīm, lā ilāha illallāhu rabbus-samāwāti wa rabbul-arḍi wa rabbul-'arsyil-karīm.",
    meaning: "Tiada tuhan yang berhak disembah selain Allah Yang Maha Agung lagi Maha Penyantun. Tiada tuhan selain Allah Tuhan Pemilik Arasy yang agung. Tiada tuhan selain Allah Tuhan langit, bumi, dan Tuhan Pemilik Arasy yang mulia."
  },
  {
    id: 36,
    title: "Doa Ketika Bertemu Musuh dan Penguasa",
    source: "HR. Abu Daud & Nasa'i",
    arabic: "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ",
    latin: "Allāhumma innā naj'aluka fī nuḥūrihim wa na'ūżubika min syurūrihim.",
    meaning: "Ya Allah, sesungguhnya kami menjadikan Engkau di leher-leher mereka (untuk menolak tipu daya mereka) dan kami berlindung kepada-Mu dari keburukan-keburukan mereka."
  },
  {
    id: 37,
    title: "Doa Orang Yang Takut Terhadap Kezaliman Penguasa",
    source: "HR. Bukhari dalam Al-Adab Al-Mufrad",
    arabic: "اللهُ أَكْبَرُ، اللهُ أَعَزُّ مِنْ خَلْقِهِ جَمِيعًا، اللهُ أَعَزُّ مِمَّا أَخَافُ وَأَحْذَرُ، أَعُوذُ بِاللَّهِ الَّذِي لَا إِلَهَ إِلَّا هُوَ مِنَ شَرِّ عَبْدِكَ فُلَانٍ وَجُنُودِهِ",
    latin: "Allāhu akbar, Allāhu a'azzu min khalqihī jamī'an, Allāhu a'azzu mimmā akhāfu wa aḥżar, a'ūżu billāhillażī lā ilāha illā huwa min syarri 'abdika fulān wa junūdihi.",
    meaning: "Allah Maha Besar, Allah lebih perkasa dari seluruh makhluk-Nya, Allah lebih perkasa dari apa yang aku takuti dan khawatirkan. Aku berlindung kepada Allah Yang tiada tuhan selain Dia dari kejahatan hamba-Mu (sebutkan nama penguasa tersebut) dan bala tentaranya."
  },
  {
    id: 38,
    title: "Doa Terhadap Musuh",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ مُنْزِلَ الكِتَابِ، سَرِيعَ الحِسَابِ، اهْزِمِ الأَحْزَابَ، اللَّهُمَّ اهْزِمْهُمْ وَزَلْزِلْهُمْ",
    latin: "Allāhumma munzilal-kitāb, sarī'al-ḥisāb, ihzimil-aḥzāb, allāhummah-zimhum wa zalzilhum.",
    meaning: "Ya Allah, Dzat yang menurunkan Kitab, Yang amat cepat perhitungan-Nya, kalahkanlah pasukan gabungan musuh. Ya Allah, cerai-beraikanlah mereka dan goncangkanlah mereka."
  },
  {
    id: 39,
    title: "Doa Orang Yang Takut Terhadap Suatu Kaum",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ",
    latin: "Allāhummak-finīhim bimā syi`t.",
    meaning: "Ya Allah, cukupkanlah aku dari gangguan mereka dengan cara apa pun yang Engkau kehendaki."
  },
  {
    id: 40,
    title: "Doa Orang Yang Ditimpa Waswas Dalam Keimanan",
    source: "HR. Bukhari & Muslim",
    arabic: "آمَنْتُ بِاللَّهِ وَرُسُلِهِ / هُوَ الأَوَّلُ وَالآخِرُ وَالظَّاهِرُ وَالبَاطِنُ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ",
    latin: "Āmantu billāhi wa rusulih. / Huwal-awwalu wal-ākhiru waẓ-ẓāhiru wal-bāṭinu wa huwa bikulli syai`in 'alīm.",
    meaning: "Aku beriman kepada Allah dan para rasul-Nya. / Dialah Yang Awal, Yang Akhir, Yang Nyata, dan Yang Gaib, dan Dia Maha Mengetahui segala sesuatu."
  },
  {
    id: 41,
    title: "Doa Melunasi Hutang",
    source: "HR. Tirmidzi & Bukhari",
    arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    latin: "Allāhumma-kfinī biḥalālika 'an ḥarāmika wa agninī bifaḍlika 'amman siwāka.",
    meaning: "Ya Allah, cukupkanlah aku dengan rezeki-Mu yang halal dari apa yang Engkau haramkan, dan kayakanlah aku dengan karunia-Mu dari selain-Mu."
  },
  {
    id: 42,
    title: "Doa Mengatasi Waswas Ketika Salat dan Mengaji",
    source: "HR. Muslim",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ (وَنَفَثَ عَنْ يَسَارِهِ ثَلَاثًا)",
    latin: "A'ūżu billāhi minasy-syaiṭānir-rajīm (meludah kecil ke sebelah kiri tiga kali).",
    meaning: "Aku berlindung kepada Allah dari godaan setan yang terkutuk (lalu meludah ringan ke sebelah kiri tiga kali)."
  },
  {
    id: 43,
    title: "Doa Orang Yang Mengalami Kesulitan Dalam Suatu Urusan",
    source: "HR. Ibnu Hibban",
    arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الحَزْنَ إِذَا شِئْتَ سَهْلًا",
    latin: "Allāhumma lā sahla illā mā ja'altahu sahlā, wa anta taj'alul-ḥazna iżā syi`ta sahlā.",
    meaning: "Ya Allah, tidak ada kemudahan kecuali apa yang Engkau jadikan mudah, dan Engkau menjadikan kesulitan itu mudah apabila Engkau menghendakinya."
  },
  {
    id: 44,
    title: "Yang Harus Diucapkan dan Dilakukan Oleh Orang Yang Berbuat Dosa",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "مَا مِنْ عَبْدٍ يُذْنِبُ ذَنْبًا فَيُحْسِنُ الطُّهُورَ، ثُمَّ يَقُومُ فَيُصَلِّي رَكْعَتَيْنِ، ثُمَّ يَسْتَغْفِرُ اللَّهَ إِلَّا غَفَرَ اللَّهُ لَهُ",
    latin: "Tidaklah seorang hamba berbuat dosa, lalu berwudu dengan baik dan mendirikan salat dua rakaat kemudian memohon ampun kepada Allah melainkan Allah pasti mengampuninya.",
    meaning: "Hendaknya berwudu dengan sempurna, lalu salat dua rakaat (salat tobat), kemudian memohon ampunan (istighfar) kepada Allah atas dosa yang telah diperbuatnya."
  },
  {
    id: 45,
    title: "Doa Mengusir Setan dan Bisikannya",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ / الأَذَانُ",
    latin: "A'ūżu billāhi minasy-syaiṭānir-rajīm. / Al-Ażān.",
    meaning: "Memohon perlindungan kepada Allah dari setan yang terkutuk, serta mengumandangkan azan karena setan lari terbirit-birit saat mendengar azan."
  },
  {
    id: 46,
    title: "Doa Ketika Mengalami Sesuatu Yang Tidak Diinginkan Atau Tak Terelakkan",
    source: "HR. Muslim",
    arabic: "قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ",
    latin: "Qadarullāhi wa mā syā`a fa'al.",
    meaning: "Ini adalah takdir Allah, dan apa yang Dia kehendaki pasti Dia laksanakan."
  },
  {
    id: 47,
    title: "Doa Untuk Orang Yang Mendapatkan Anak Dan Jawabannya",
    source: "Al-Hasan Al-Bashri dalam Al-Adzkar",
    arabic: "بَارَكَ اللَّهُ لَكَ فِي المَوْهُوبِ لَكَ، وَشَكَرْتَ الوَاهِبَ، وَبَلَغَ أَشُدَّهُ، وَرُزِقْتَ بِرَّهُ",
    latin: "Bārakallāhu laka fil-mawhūbi lak, wa syakartal-wāhib, wa balaga asyuddah, wa ruziqta birrah.",
    meaning: "Semoga Allah memberkahimu pada anak yang dianugerahkan kepadamu, semoga engkau mensyukuri Sang Pemberi, anak ini mencapai usia dewasa, dan engkau dianugerahi kebaikannya."
  },
  {
    id: 48,
    title: "Doa Perlindungan Bagi Anak",
    source: "HR. Bukhari",
    arabic: "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    latin: "U'īżukumā bikalimātillāhit-tāmmah, min kulli syaiṭāniw wa hāmmah, wa min kulli 'ainil-lāmmah.",
    meaning: "Aku memohon perlindungan untuk kalian berdua dengan kalimat-kalimat Allah yang sempurna, dari setiap setan, binatang berbisa, dan dari setiap mata yang memandang jahat ('ain)."
  },
  {
    id: 49,
    title: "Doa Untuk Orang Sakit Saat Menjenguknya",
    source: "HR. Bukhari & Tirmidzi",
    arabic: "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ / أَسْأَلُ اللَّهَ العَظِيمَ رَبَّ العَرْشِ العَظِيمِ أَنْ يَشْفِيَكَ (سَبْعَ مَرَّاتٍ)",
    latin: "Lā ba`sa ṭahūrun insyā`allāh. / As`alullāhal-'aẓīm rabbal-'arsyil-'aẓīm an yasyfiyak (7x).",
    meaning: "Tidak apa-apa, semoga sakitmu ini menjadi pembersih dosa, insya Allah. / Aku memohon kepada Allah Yang Maha Agung, Tuhan Arasy yang agung, agar menyembuhkanmu (dibaca tujuh kali)."
  },
  {
    id: 50,
    title: "Keutamaan Menjenguk Orang Sakit",
    source: "HR. Tirmidzi & Ibnu Majah",
    arabic: "إِذَا عَادَ الرَّجُلُ أَخَاهُ المُسْلِمَ مَشَى فِي خِرَافَةِ الجَنَّةِ حَتَّى يَجْلِسَ، فَإِذَا جَلَسَ غَمَرَتْهُ الرَّحْمَةُ",
    latin: "Iżā 'ādar-rajulu akhāhul-muslima masyā fī khurāfatil-jannati ḥattā yajlis, fa iżā jalasa gamarathur-raḥmah.",
    meaning: "Apabila seseorang menjenguk saudaranya sesama muslim, ia senantiasa berjalan di taman surga hingga ia duduk. Dan apabila telah duduk, rahmat Allah meliputinya secara menyeluruh."
  },
  {
    id: 51,
    title: "Doa Orang Sakit Yang Tidak Memiliki Harapan Sembuh",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الأَعْلَى",
    latin: "Allāhummag-fir lī war-ḥamnī wa alḥiqnī bir-rafīqil-a'lā.",
    meaning: "Ya Allah, ampunilah aku, rahmati aku, dan pertemukanlah aku dengan Teman Yang Tertinggi (para nabi dan orang-orang saleh di surga)."
  },
  {
    id: 52,
    title: "Menalkin Orang Yang Sekarat",
    source: "HR. Abu Daud",
    arabic: "مَنْ كَانَ آخِرُ كَلَامِهِ لَا إِلَهَ إِلَّا اللهُ دَخَلَ الجَنَّةَ",
    latin: "Man kāna ākhiru kalāmihī lā ilāha illallāh dakhalal-jannah.",
    meaning: "Siapa yang ucapan terakhirnya adalah 'La ilaha illallah', dia pasti masuk ke dalam surga (hendaklah menuntunnya membaca kalimat tahlil ini secara santun)."
  },
  {
    id: 53,
    title: "Doa Orang Yang Ditimpa Musibah",
    source: "HR. Muslim",
    arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    latin: "Innā lillāhi wa innā ilaihi rāji'ūn. Allāhumma`-jurnī fī muṣībatī wa akhlif lī khairan minhā.",
    meaning: "Sesungguhnya kami adalah milik Allah dan sesungguhnya hanya kepada-Nya kami kembali. Ya Allah, berilah pahala kepadaku atas musibahku ini dan berilah ganti bagiku dengan yang lebih baik daripadanya."
  },
  {
    id: 54,
    title: "Doa Ketika Memejamkan Mata Mayit",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ اغْفِرْ لِفُلَانٍ وَارْفَعْ دَرَجَتَهُ فِي المَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الغَابِرِينَ، وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ العَالَمِينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ وَنَوِّرْ لَهُ فِيهِ",
    latin: "Allāhummag-fir li-fulān, war-fa' darajatahū fil-mahdiyyīn, wakh-lufhu fī 'aqibihī fil-gābirīn, wag-fir lanā wa lahū yā rabbal-'ālamīn, waf-saḥ lahū fī qabrihī wa nawwir lahū fīh.",
    meaning: "Ya Allah, ampunilah (sebut nama mayit), tinggikanlah derajatnya bersama orang-orang yang mendapat petunjuk, gantikanlah kedudukannya untuk orang-orang yang ditinggalkannya, ampunilah kami dan dia wahai Penguasa Alam Semesta, lapangkanlah kuburnya, dan terangilah ia di dalamnya."
  },
  {
    id: 55,
    title: "Doa Untuk Mayit Dalam Salat Jenazah",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالمَاءِ وَالثَّلْجِ وَالبَرَدِ، وَنَقِّهِ مِنَ الخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الأَبْيَضَ مِنَ الدَّنَسِ",
    latin: "Allāhummag-fir lahū war-ḥamhu, wa 'āfihī wa'-fu 'anhu, wa akrim nuzulahū, wa wassi' mudkhalahū, wag-silhu bil-mā`i waṡ-ṡalji wal-barad, wa naqqihī minal-khaṭāyā kamā naqqaitas-ṡaubal-abyaḍa minad-danas.",
    meaning: "Ya Allah, ampunilah dia, rahmati dia, selamatkan dia, maafkanlah dia, muliakanlah tempat tinggalnya, lapangkanlah tempat masuknya, cucilah dia dengan air, salju, dan embun, dan bersihkanlah dia dari kesalahan-kesalahan sebagaimana Engkau membersihkan baju putih dari kotoran."
  },
  {
    id: 56,
    title: "Doa Untuk Mayit Bayi Ketika Salat Jenazah",
    source: "HR. Baihaqi & Al-Baghawi",
    arabic: "اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا وَسَلَفًا وَأَجْرًا",
    latin: "Allāhummaj-'alhu lanā faraṭan wa salafan wa ajrā.",
    meaning: "Ya Allah, jadikanlah ia bagi kami sebagai simpanan pendahulu, pembuka jalan, dan pahala yang besar di akhirat kelak."
  },
  {
    id: 57,
    title: "Doa Takziah",
    source: "HR. Bukhari & Muslim",
    arabic: "إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ",
    latin: "Inna lillāhi mā akhaża, wa lahū mā a'ṭā, wa kullu syai`in 'indahū bi-ajalim musammā, faltasbir wal-taḥtasib.",
    meaning: "Sesungguhnya milik Allah apa yang telah Dia ambil dan milik-Nya apa yang telah Dia beri, dan segala sesuatu di sisi-Nya memiliki batas waktu yang telah ditentukan, maka bersabarlah dan berharaplah pahala dari-Nya."
  },
  {
    id: 58,
    title: "Doa Ketika Memasukkan Mayat Ke Liang Kubur",
    source: "HR. Abu Daud",
    arabic: "بِسْمِ اللهِ وَعَلَى سُنَّةِ رَسُولِ اللهِ",
    latin: "Bismillāhi wa 'alā sunnati rasūlillāh.",
    meaning: "Dengan nama Allah dan di atas sunnah Rasulullah."
  },
  {
    id: 59,
    title: "Doa Setelah Selesai Mengubur Mayat",
    source: "HR. Abu Daud & Hakim",
    arabic: "اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ثَبِّتْهُ",
    latin: "Allāhummag-fir lah, allāhumma ṡabbit-hu.",
    meaning: "Ya Allah, ampunilah dia. Ya Allah, teguhkanlah dia (dalam menjawab pertanyaan malaikat kubur)."
  },
  {
    id: 60,
    title: "Doa Ziarah Kubur",
    source: "HR. Muslim",
    arabic: "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ المُؤْمِنِينَ وَالمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ العَافِيَةَ",
    latin: "As-salāmu 'alaikum ahlad-diyāri minal-mu`minīna wal-muslimīn, wa innā in syā`allāhu bikum lāḥiqūn, as`alullāha lanā wa lakumul-'āfiyah.",
    meaning: "Semoga keselamatan tercurah kepada kalian wahai penghuni kubur dari kalangan kaum mukminin dan muslimin, dan sesungguhnya kami insya Allah akan menyusul kalian. Aku memohon keselamatan kepada Allah bagi kami dan bagi kalian."
  },
  {
    id: 61,
    title: "Doa Ketika Angin Kencang",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ",
    latin: "Allāhumma innī as`aluka khairahā wa khaira mā fīhā wa khaira mā ursilat bih, wa a'ūżubika min syarrihā wa syarri mā fīhā wa syarri mā ursilat bih.",
    meaning: "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan angin ini, kebaikan apa yang ada di dalamnya, dan kebaikan tujuan ia dihembuskan. Dan aku berlindung kepada-Mu dari keburukan angin ini, keburukan apa yang ada di dalamnya, dan keburukan tujuan ia dihembuskan."
  },
  {
    id: 62,
    title: "Doa Ketika Mendengar Petir",
    source: "Muwaththa' Malik",
    arabic: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالمَلَائِكَةُ مِنْ خِيفَتِهِ",
    latin: "Subḥānallażī yusabbiḥur-ra'du biḥamdihī wal-malā`ikatu min khīfatih.",
    meaning: "Maha Suci Allah yang petir bertasbih dengan memuji-Nya, demikian pula para malaikat karena takut kepada-Nya."
  },
  {
    id: 63,
    title: "Doa Meminta Hujan",
    source: "HR. Abu Daud",
    arabic: "اللَّهُمَّ أَسْقِنَا غَيْثًا مُغِيثًا مَرِيئًا مَرِيعًا نَافِعًا غَيْرَ ضَارٍّ عَاجِلًا غَيْرَ آجِلٍ",
    latin: "Allāhummas-qinā gaisan mugīṡan marī`an marī'an nāfi'an gaira ḍārrin 'ājilan gaira ājil.",
    meaning: "Ya Allah, turunkanlah hujan kepada kami, hujan yang menyelamatkan, menyegarkan, menyuburkan, bermanfaat dan tidak membahayakan, segera dan tidak ditunda-tunda."
  },
  {
    id: 64,
    title: "Doa Ketika Melihat Hujan",
    source: "HR. Bukhari",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    latin: "Allāhumma ṣayyiban nāfi'ā.",
    meaning: "Ya Allah, jadikanlah hujan ini sebagai curahan yang membawa manfaat."
  },
  {
    id: 65,
    title: "Zikir Setelah Hujan Turun",
    source: "HR. Bukhari & Muslim",
    arabic: "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ",
    latin: "Muṭirnā bifaḍlillāhi wa raḥmatih.",
    meaning: "Kita telah diberi hujan berkat karunia Allah dan rahmat-Nya."
  },
  {
    id: 66,
    title: "Doa Meminta Agar Hujan Reda",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الآكَامِ وَالظِّرَابِ وَبُطُونِ الأَوْدِيَةِ وَمَنَابِتِ الشَّجَرِ",
    latin: "Allāhumma ḥawālainā wa lā 'alainā, allāhumma 'alal-ākāmi waẓ-ẓirābi wa buṭūnil-awdiyati wa manābitisy-syajar.",
    meaning: "Ya Allah, turunkanlah hujan di sekitar kami dan jangan membahayakan kami. Ya Allah, curahkanlah di atas bukit-bukit, gunung-gunung kecil, lembah-lembah, dan tempat-tempat tumbuhnya pepohonan."
  },
  {
    id: 67,
    title: "Doa Melihat Hilal",
    source: "HR. Tirmidzi & Ahmad",
    arabic: "اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالأَمْنِ وَالإِيمَانِ، وَالسَّلَامَةِ وَالإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ وَتَرْضَى، رَبُّنَا وَرَبُّكَ اللَّهُ",
    latin: "Allāhu akbar, allāhumma ahillahu 'alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu wa tarḍā, rabbunā wa rabbukallāh.",
    meaning: "Allah Maha Besar. Ya Allah, terbitkanlah hilal ini kepada kami dengan membawa keamanan dan keimanan, keselamatan dan Islam, serta taufik untuk menjalankan apa yang Engkau cintai dan Engkau ridai. Tuhan kami dan Tuhanmu (wahai bulan) adalah Allah."
  },
  {
    id: 68,
    title: "Doa Ketika Berbuka Puasa",
    source: "HR. Abu Daud",
    arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ العُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
    latin: "Żahabaẓ-ẓama`u wab-tallatil-'urūqu wa ṡabatal-ajru in syā`allāh.",
    meaning: "Rasa haus telah hilang, urat-urat telah basah, dan pahala telah ditetapkan, insya Allah."
  },
  {
    id: 69,
    title: "Doa Sebelum Makan",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "بِسْمِ اللهِ (فَإِنْ نَسِيَ: بِسْمِ اللهِ فِي أَوَّلِهِ وَآخِرِهِ)",
    latin: "Bismillāh. (Jika lupa: Bismillāhi fī awwalihī wa ākhirih).",
    meaning: "Dengan nama Allah. (Jika lupa membaca di awal, ucapkan: Dengan nama Allah di awal dan di akhirnya)."
  },
  {
    id: 70,
    title: "Doa Setelah Makan",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "الحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    latin: "Alḥamdulillāhillażī aṭ'amanī hāżā wa razaqanīhi min gairi ḥawlin minnī wa lā quwwah.",
    meaning: "Segala puji bagi Allah yang telah memberiku makanan ini dan menganugerahkannya kepadaku tanpa ada daya dan kekuatan dariku."
  },
  {
    id: 71,
    title: "Doa Tamu Untuk Pemilik Makanan",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ",
    latin: "Allāhumma bārik lahum fīmā razaqtahum, wag-fir lahum war-ḥamhum.",
    meaning: "Ya Allah, berkahilah mereka pada apa yang telah Engkau rezekikan kepada mereka, ampunilah mereka, dan rahmatilah mereka."
  },
  {
    id: 72,
    title: "Sindiran Melalui Doa Untuk Meminta Makanan Atau Minuman",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي، وَأَسْقِ مَنْ أَسْقَانِي",
    latin: "Allāhumma aṭ'im man aṭ'amanī, wa asqi man asqānī.",
    meaning: "Ya Allah, berilah makan kepada orang yang telah memberiku makan, dan berilah minum kepada orang yang telah memberiku minum."
  },
  {
    id: 73,
    title: "Doa Ketika Berbuka Di Sebuah Keluarga",
    source: "HR. Abu Daud",
    arabic: "أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ المَلَائِكَةُ",
    latin: "Afṭara 'indakumuṣ-ṣā`imūn, wa akala ṭa'āmakumul-abrār, wa ṣallat 'alaikumul-malā`ikah.",
    meaning: "Semoga orang-orang yang berpuasa berbuka di tempat kalian, orang-orang yang berbakti memakan makanan kalian, dan para malaikat mendoakan keselamatan bagi kalian."
  },
  {
    id: 74,
    title: "Doa Orang Yang Berpuasa Ketika Menghadiri Jamuan Makan dan Tidak Ikut Makan",
    source: "HR. Muslim",
    arabic: "إِذَا دُعِيَ أَحَدُكُمْ فَلْيُجِبْ، فَإِنْ كَانَ صَائِمًا فَلْيُصَلِّ، وَإِنْ كَانَ مُفْطِرًا فَلْيَطْعَمْ",
    latin: "Iżā du'iya aḥadukum falyujib, fa in kāna ṣā`iman falyuṣalli, wa in kāna mufṭiran falyaṭ'am.",
    meaning: "Apabila salah seorang di antara kalian diundang maka hendaklah ia memenuhi undangan tersebut; jika ia sedang berpuasa maka hendaklah ia mendoakan kebaikan bagi tuan rumah, dan jika tidak berpuasa hendaklah ia makan."
  },
  {
    id: 75,
    title: "Ucapan Orang Yang Berpuasa Ketika Dicaci Orang",
    source: "HR. Bukhari & Muslim",
    arabic: "إِنِّي صَائِمٌ، إِنِّي صَائِمٌ",
    latin: "Innī ṣā`im, innī ṣā`im.",
    meaning: "Sesungguhnya aku sedang berpuasa, sesungguhnya aku sedang berpuasa."
  },
  {
    id: 76,
    title: "Doa Ketika Melihat Putik Buah",
    source: "HR. Muslim",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا، وَبَارِكْ لَنَا فِي مَدِينَتِنَا، وَبَارِكْ لَنَا فِي صَاعِنَا، وَبَارِكْ لَنَا فِي مُدِّنَا",
    latin: "Allāhumma bārik lanā fī ṡamarinā, wa bārik lanā fī madīnatinā, wa bārik lanā fī ṣā'inā, wa bārik lanā fī muddinā.",
    meaning: "Ya Allah, berkahilah kami pada buah-buahan kami, berkahilah kami pada kota kami, berkahilah kami pada takaran sha' kami, dan berkahilah kami pada takaran mud kami."
  },
  {
    id: 77,
    title: "Doa Bersin",
    source: "HR. Bukhari",
    arabic: "الحَمْدُ لِلَّهِ / يَرْحَمُكَ اللهُ / يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    latin: "Alḥamdu lillāh. / Yarḥamukallāh. / Yahdīkumullāhu wa yuṣliḥu bālakum.",
    meaning: "Orang yang bersin membaca: Alhamdu lillah. Yang mendengar menjawab: Yarhamukallah. Lalu yang bersin mendoakan balik: Yahdikumullahu wa yuslihu balakum (Semoga Allah memberi kalian petunjuk dan memperbaiki keadaan kalian)."
  },
  {
    id: 78,
    title: "Ucapan Untuk Orang Kafir Ketika Dia Bersin Lalu Memuji Allah",
    source: "HR. Tirmidzi & Abu Daud",
    arabic: "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    latin: "Yahdīkumullāhu wa yuṣliḥu bālakum.",
    meaning: "Semoga Allah memberikan kalian petunjuk dan memperbaiki keadaan kalian (tidak membaca yarhamukallah)."
  },
  {
    id: 79,
    title: "Doa Untuk Pengantin",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    latin: "Bārakallāhu laka, wa bāraka 'alaika, wa jama'a bainakumā fī khair.",
    meaning: "Semoga Allah memberkahimu dan melimpahkan keberkahan atasmu, serta mengumpulkan kalian berdua dalam kebaikan."
  },
  {
    id: 80,
    title: "Doa Pengantin dan Ketika Membeli Hewan",
    source: "HR. Abu Daud & Ibnu Majah",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ",
    latin: "Allāhumma innī as`aluka khairahā wa khaira mā jabaltahā 'alaih, wa a'ūżubika min syarrihā wa syarri mā jabaltahā 'alaih.",
    meaning: "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikannya dan kebaikan watak yang Engkau ciptakan padanya, dan aku berlindung kepada-Mu dari keburukannya dan keburukan watak yang Engkau ciptakan padanya."
  },
  {
    id: 81,
    title: "Doa Sebelum Menggauli Istri",
    source: "HR. Bukhari & Muslim",
    arabic: "بِسْمِ اللهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا",
    latin: "Bismillāh, allāhumma jannibnasy-syaiṭān, wa jannibisy-syaiṭāna mā razaqtanā.",
    meaning: "Dengan nama Allah, Ya Allah jauhkanlah kami dari setan dan jauhkanlah setan dari rezeki (anak) yang Engkau anugerahkan kepada kami."
  },
  {
    id: 82,
    title: "Doa Ketika Marah",
    source: "HR. Bukhari & Muslim",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "A'ūżu billāhi minasy-syaiṭānir-rajīm.",
    meaning: "Aku berlindung kepada Allah dari godaan setan yang terkutuk."
  },
  {
    id: 83,
    title: "Doa Melihat Orang Ditimpa Musibah",
    source: "HR. Tirmidzi",
    arabic: "الحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ، وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا",
    latin: "Alḥamdulillāhillażī 'āfānī mimmab-talāka bih, wa faḍḍalanī 'alā kaṡīrim mimman khalaqa tafḍīlā.",
    meaning: "Segala puji bagi Allah yang telah menyelamatkan aku dari musibah yang menimpamu, dan memberikan kelebihan kepadaku atas banyak dari makhluk yang telah Dia ciptakan."
  },
  {
    id: 84,
    title: "Bacaan di Dalam Majelis",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الغَفُورُ (مِائَةَ مَرَّةٍ)",
    latin: "Rabbig-fir lī wa tub 'alayya innaka antat-tawwābul-gafūr (100x).",
    meaning: "Wahai Tuhanku, ampunilah aku dan terimalah tobatku, sesungguhnya Engkaulah Maha Penerima Tobat lagi Maha Pengampun (dibaca 100 kali dalam majelis)."
  },
  {
    id: 85,
    title: "Doa Penutup Majelis",
    source: "HR. Abu Daud, Tirmidzi & Nasa'i",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    latin: "Subḥānakallāhumma wa bi ḥamdika, asyhadu allā ilāha illā anta, astagfiruka wa atūbu ilaik.",
    meaning: "Maha Suci Engkau ya Allah dengan memuji-Mu. Aku bersaksi tiada tuhan yang berhak disembah selain Engkau. Aku memohon ampun dan bertobat kepada-Mu."
  },
  {
    id: 86,
    title: "Doa Untuk Orang Yang Mengucapkan \"Semoga Allah Mengampunimu\"",
    source: "HR. Ahmad & Nasa'i",
    arabic: "وَلكَ (أَوْ: غَفَرَ اللَّهُ لَنَا وَلَكَ)",
    latin: "Wa laka (atau: Gafarallāhu lanā wa lak).",
    meaning: "Dan bagimu juga (atau: Semoga Allah mengampuni kami dan engkau juga)."
  },
  {
    id: 87,
    title: "Doa Untuk Orang Yang Berbuat Baik Kepadamu",
    source: "HR. Tirmidzi",
    arabic: "جَزَاكَ اللَّهُ خَيْرًا",
    latin: "Jazākallāhu khairā.",
    meaning: "Semoga Allah membalasmu dengan kebaikan yang berlimpah."
  },
  {
    id: 88,
    title: "Sesuatu Yang Dapat Melindungi Dari Dajjal",
    source: "HR. Muslim",
    arabic: "مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الكَهْفِ عُصِمَ مِنَ الدَّجَّالِ",
    latin: "Man ḥafiẓa 'asyra āyātim min awwali sūratil-Kahfi 'uṣima minad-Dajjāl.",
    meaning: "Siapa yang menghafal sepuluh ayat pertama dari surah Al-Kahfi, dia akan terlindungi dari fitnah Dajjal (serta berlindung dari Dajjal setelah tasyahud akhir)."
  },
  {
    id: 89,
    title: "Doa Untuk Orang Yang Mengucapkan \"Aku Mencintaimu Karena Allah\"",
    source: "HR. Abu Daud",
    arabic: "أَحَبَّكَ الَّذِي أَحْبَبْتَنِي لَهُ",
    latin: "Aḥabbakallażī aḥbabtanī lah.",
    meaning: "Semoga Allah yang karena-Nya engkau mencintaiku, juga mencintaimu."
  },
  {
    id: 90,
    title: "Doa Untuk Orang Yang Memberikan Hartanya Kepadamu",
    source: "HR. Bukhari",
    arabic: "بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ",
    latin: "Bārakallāhu laka fī ahlika wa mālik.",
    meaning: "Semoga Allah memberkahimu pada keluargamu dan harta bendamu."
  },
  {
    id: 91,
    title: "Doa Untuk Orang Yang Memberi Pinjaman Ketika Melunasi Hutang",
    source: "HR. Nasa'i & Ibnu Majah",
    arabic: "بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، إِنَّمَا جَزَاءُ السَّلَفِ الحَمْدُ وَالأَدَاءُ",
    latin: "Bārakallāhu laka fī ahlika wa mālik, innamā jazā`us-salafil-ḥamdu wal-adā`.",
    meaning: "Semoga Allah memberkahimu pada keluarga dan hartamu. Sesungguhnya balasan dari pinjaman adalah ucapan pujian/terima kasih dan pelunasan tepat waktu."
  },
  {
    id: 92,
    title: "Doa Takut Dari Kesyirikan",
    source: "HR. Ahmad",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ",
    latin: "Allāhumma innī a'ūżubika an usyrika bika wa anā a'lam, wa astagfiruka limā lā a'lam.",
    meaning: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari menyekutukan-Mu sedangkan aku mengetahuinya, dan aku memohon ampunan-Mu atas apa yang tidak aku ketahui."
  },
  {
    id: 93,
    title: "Doa Untuk Orang Yang Mengucapkan \"Bārakallāhu Fīka\"",
    source: "HR. Ibnu Sunni",
    arabic: "وَفِيكَ بَارَكَ اللَّهُ",
    latin: "Wa fīka bārakallāh.",
    meaning: "Dan semoga Allah memberkahimu juga."
  },
  {
    id: 94,
    title: "Doa Menolak Perasaan Sial",
    source: "HR. Ahmad",
    arabic: "اللَّهُمَّ لَا طَيْرَ إِلَّا طَيْرُكَ، وَلَا خَيْرَ إِلَّا خَيْرُكَ، وَلَا إِلَهَ غَيْرُكَ",
    latin: "Allāhumma lā ṭaira illā ṭairuk, wa lā khaira illā khairuk, wa lā ilāha gairuk.",
    meaning: "Ya Allah, tidak ada kesialan kecuali yang telah Engkau tetapkan, tidak ada kebaikan kecuali kebaikan-Mu, dan tidak ada sesembahan yang berhak disembah selain Engkau."
  },
  {
    id: 95,
    title: "Doa Berkendaraan",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "بِسْمِ اللهِ، الحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    latin: "Bismillāh, alḥamdulillāh, subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn.",
    meaning: "Dengan nama Allah, segala puji bagi Allah. Maha Suci Tuhan yang telah menundukkan kendaraan ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya hanya kepada Tuhan kamilah kami akan kembali."
  },
  {
    id: 96,
    title: "Doa Safar",
    source: "HR. Muslim",
    arabic: "اللهُ أَكْبَرُ (ثَلَاثًا)، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا البِرَّ وَالتَّقْوَى، وَمِنَ العَمَلِ مَا تَرْضَى",
    latin: "Allāhu akbar (3x), subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn. Allāhumma innā nas`aluka fī safarinā hāżal-birra wat-taqwā, wa minal-'amali mā tarḍā.",
    meaning: "Allah Maha Besar (tiga kali). Maha Suci Tuhan yang telah menundukkan kendaraan ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami. Ya Allah, sesungguhnya kami memohon kepada-Mu dalam perjalanan kami ini kebaikan dan ketakwaan, serta amal perbuatan yang Engkau ridai."
  },
  {
    id: 97,
    title: "Doa Masuk Suatu Perkampungan Atau Negeri",
    source: "HR. Hakim & Ibnu Sunni",
    arabic: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ القَرْيَةِ وَخَيْرَ أَهْلِهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ أَهْلِهَا",
    latin: "Allāhumma rabbas-samāwātis-sab'i wa mā aẓlaln, wa rabbal-araḍīnas-sab'i wa mā aqlaln, as`aluka khaira hāżihil-qaryati wa khaira ahlihā, wa a'ūżubika min syarrihā wa syarri ahlihā.",
    meaning: "Ya Allah, Tuhan tujuh lapis langit dan apa yang dinaunginya, Tuhan tujuh lapis bumi dan apa yang di atasnya. Aku memohon kepada-Mu kebaikan negeri ini dan kebaikan penduduknya, dan aku berlindung kepada-Mu dari keburukan negeri ini dan keburukan penduduknya."
  },
  {
    id: 98,
    title: "Doa Masuk Pasar",
    source: "HR. Tirmidzi & Hakim",
    arabic: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu, yuḥyī wa yumītu, wa huwa ḥayyun lā yamūt, biyadihil-khair, wa huwa 'alā kulli syai`in qadīr.",
    meaning: "Tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, milik-Nya kerajaan dan milik-Nya segala pujian, Dia yang menghidupkan dan yang mematikan, dan Dia Maha Hidup tidak pernah mati. Di tangan-Nya segala kebaikan dan Dia Maha Kuasa atas segala sesuatu."
  },
  {
    id: 99,
    title: "Doa Ketika Kendaraan Tergelincir",
    source: "HR. Abu Daud",
    arabic: "بِسْمِ اللهِ",
    latin: "Bismillāh.",
    meaning: "Dengan nama Allah (karena jika mengucapkan 'celakalah setan', setan akan membesar seperti rumah, tetapi bila membaca Bismillah ia akan mengecil seperti lalat)."
  },
  {
    id: 100,
    title: "Doa Musafir Untuk Orang Mukim",
    source: "HR. Ahmad & Ibnu Majah",
    arabic: "أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ",
    latin: "Astaudi'ukumullāhallażī lā taḍī'u wadā`i'uh.",
    meaning: "Aku menitipkan kalian kepada Allah yang tidak pernah menyia-nyiakan titipan yang dipercayakan kepada-Nya."
  },
  {
    id: 101,
    title: "Doa Orang Mukim Untuk Musafir",
    source: "HR. Tirmidzi & Abu Daud",
    arabic: "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ",
    latin: "Astaudi'ullāha dīnaka, wa amānataka, wa khawātīma 'amalik.",
    meaning: "Aku menitipkan kepada Allah agamamu, amanahmu, dan penutup amal perbuatanmu."
  },
  {
    id: 102,
    title: "Takbir dan Tasbih Dalam Perjalanan Safar",
    source: "HR. Bukhari",
    arabic: "كُنَّا إِذَا صَعِدْنَا كَبَّرْنَا، وَإِذَا نَزَلْنَا سَبَّحْنَا",
    latin: "Kunnā iżā ṣa'idnā kabbarnā, wa iżā nazalnā sabbaḥnā.",
    meaning: "Kami (para sahabat) apabila berjalan mendaki/naik mengucapkan takbir (Allāhu Akbar), dan apabila menurun mengucapkan tasbih (Subḥānallāh)."
  },
  {
    id: 103,
    title: "Doa Musafir Ketika Memasuki Akhir Malam",
    source: "HR. Muslim",
    arabic: "سَمَّعَ سَامِعٌ بِحَمْدِ اللَّهِ، وَحُسْنِ بَلَائِهِ عَلَيْنَا، رَبَّنَا صَاحِبْنَا، وَأَفْضِلْ عَلَيْنَا، عَائِذًا بِاللَّهِ مِنَ النَّارِ",
    latin: "Samma'a sāmi'un biḥamdillāhi wa ḥusni balā`ihī 'alainā, rabbanā ṣāḥibnā wa afḍil 'alainā, 'ā`iżan billāhi minan-nār.",
    meaning: "Semoga ada yang mendengarkan pujian kami kepada Allah atas nikmat dan ujian-Nya yang baik bagi kami. Wahai Tuhan kami, sertailah perjalanan kami, berikanlah karunia kepada kami, seraya kami berlindung kepada Allah dari siksa api neraka."
  },
  {
    id: 104,
    title: "Doa Ketika Singgah Di Suatu Tempat Dalam Perjalanan Atau Lainnya",
    source: "HR. Muslim",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    latin: "A'ūżu bi kalimātillāhit-tāmmāti min syarri mā khalaq.",
    meaning: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan apa yang telah Dia ciptakan."
  },
  {
    id: 105,
    title: "Zikir Ketika Pulang Dari Safar",
    source: "HR. Bukhari & Muslim",
    arabic: "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    latin: "Āyibūna, tā`ibūna, 'ābidūna, lirabbinā ḥāmidūn.",
    meaning: "Kami kembali dengan bertobat, beribadah, dan hanya kepada Tuhan kamilah kami memuji."
  },
  {
    id: 106,
    title: "Ucapan Orang Yang Mendapatkan Kabar Baik Atau Buruk",
    source: "HR. Ibnu Majah & Hakim",
    arabic: "الحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ / الحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ",
    latin: "Alḥamdulillāhillażī bini'matihī tatimmuṣ-ṣāliḥāt. / Alḥamdulillāhi 'alā kulli ḥāl.",
    meaning: "Kabar baik: Segala puji bagi Allah yang dengan nikmat-Nya sempurnalah segala kebaikan. Kabar tidak menyenangkan: Segala puji bagi Allah dalam setiap keadaan."
  },
  {
    id: 107,
    title: "Keutamaan Selawat Kepada Nabi",
    source: "HR. Muslim & Tirmidzi",
    arabic: "مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا",
    latin: "Man ṣallā 'alayya ṣalātan ṣallallāhu 'alaihi bihā 'asyrā.",
    meaning: "Siapa yang berselawat kepadaku satu kali, Allah akan berselawat (memberi rahmat) kepadanya sepuluh kali."
  },
  {
    id: 108,
    title: "Menebarkan Salam",
    source: "HR. Muslim",
    arabic: "لَا تَدْخُلُونَ الجَنَّةَ حَتَّى تُؤْمِنُوا، وَلَا تُؤْمِنُوا حَتَّى تَحَابُّوا، أَوَلَا أَدُلُّكُمْ عَلَى شَيْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلَامَ بَيْنَكُمْ",
    latin: "Lā tadkhulūnal-jannata ḥattā tu`minū, wa lā tu`minū ḥattā taḥābbū, awalā adullukum 'alā syai`in iżā fa'altumūhu taḥābabtum? Afsyus-salāma bainakum.",
    meaning: "Kalian tidak akan masuk surga sampai kalian beriman, dan kalian tidak beriman sampai kalian saling mencintai. Maukah kutunjukkan suatu amalan yang bila kalian kerjakan membuat kalian saling mencintai? Sebarkanlah salam di antara kalian."
  },
  {
    id: 109,
    title: "Cara Menjawab Salam Orang Kafir Ketika Mengucapkan Salam",
    source: "HR. Bukhari & Muslim",
    arabic: "وَعَلَيْكُمْ",
    latin: "Wa 'alaikum.",
    meaning: "Dan atas kalian juga."
  },
  {
    id: 110,
    title: "Doa Ketika Mendengar Kokok Ayam dan Ringkikan Keledai",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ / أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "Allāhumma innī as`aluka min faḍlik (ayam berkokok). / A'ūżu billāhi minasy-syaiṭānir-rajīm (keledai meringkik).",
    meaning: "Mendengar kokok ayam (melihat malaikat): Ya Allah, aku memohon sebagian karunia-Mu. Mendengar ringkikan keledai (melihat setan): Aku berlindung kepada Allah dari setan yang terkutuk."
  },
  {
    id: 111,
    title: "Doa Ketika Mendengar Gonggongan Anjing Di Malam Hari",
    source: "HR. Abu Daud & Ahmad",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "A'ūżu billāhi minasy-syaiṭānir-rajīm.",
    meaning: "Aku berlindung kepada Allah dari godaan setan yang terkutuk (karena anjing melihat apa yang tidak kalian lihat)."
  },
  {
    id: 112,
    title: "Doa Untuk Orang Yang Telah Engkau Caci",
    source: "HR. Bukhari & Muslim",
    arabic: "اللَّهُمَّ فَأَيُّمَا مُؤْمِنٍ سَبَبْتُهُ فَاجْعَلْ ذَلِكَ لَهُ قُرْبَةً إِلَيْكَ يَوْمَ القِيَامَةِ",
    latin: "Allāhumma fa-ayyumā mu`minin sababtuhū faj-'al żālika lahū qurbatan ilaika yaumal-qiyāmah.",
    meaning: "Ya Allah, siapapun dari orang mukmin yang pernah aku cela, jadikanlah hal itu baginya sebagai sarana pendekatan diri kepada-Mu pada hari Kiamat kelak."
  },
  {
    id: 113,
    title: "Ucapan Ketika Memuji Seorang Muslim",
    source: "HR. Muslim",
    arabic: "أَحْسِبُ فُلَانًا وَاللَّهُ حَسِيبُهُ، وَلَا أُزَكِّي عَلَى اللَّهِ أَحَدًا",
    latin: "Aḥsibu fulānan wallāhu ḥasībuh, wa lā uzakkī 'alallāhi aḥadā.",
    meaning: "Aku mengira bahwa fulan seperti itu, dan Allah yang Maha Mengetahui kenyataannya, dan aku tidak menganggap suci seorang pun di hadapan Allah."
  },
  {
    id: 114,
    title: "Ucapan Seorang Muslim Ketika Dipuji",
    source: "HR. Bukhari dalam Al-Adab Al-Mufrad",
    arabic: "اللَّهُمَّ لَا تُؤَاخِذْنِي بِمَا يَقُولُونَ، وَاغْفِرْ لِي مَا لَا يَعْلَمُونَ، [وَاجْعَلْنِي خَيْرًا مِمَّا يَظُنُّونَ]",
    latin: "Allāhumma lā tu`ākhiżnī bimā yaqūlūn, wag-fir lī mā lā ya'lamūn, [waj-'alnī khairan mimmā yaẓunnūn].",
    meaning: "Ya Allah, janganlah Engkau menghukumku karena apa yang mereka katakan, ampunilah dosaku yang tidak mereka ketahui, dan jadikanlah aku lebih baik daripada apa yang mereka sangkakan."
  },
  {
    id: 115,
    title: "Talbiah Orang Yang Berihram Haji Atau Umrah",
    source: "HR. Bukhari & Muslim",
    arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الحَمْدَ وَالنِّعْمَةَ لَكَ وَالمُلْكَ، لَا شَرِيكَ لَكَ",
    latin: "Labbaikallāhumma labbaīk, labbaīka lā syarīka laka labbaīk, innal-ḥamda wan-ni'mata laka wal-mulk, lā syarīka lak.",
    meaning: "Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Aku penuhi panggilan-Mu, tiada sekutu bagi-Mu, aku penuhi panggilan-Mu. Sesungguhnya segala pujian, nikmat, dan kerajaan adalah milik-Mu, tiada sekutu bagi-Mu."
  },
  {
    id: 116,
    title: "Bertakbir Ketika Menghampiri Hajar Aswad",
    source: "HR. Bukhari",
    arabic: "اللهُ أَكْبَرُ",
    latin: "Allāhu akbar.",
    meaning: "Allah Maha Besar (saat bertawaf setiap kali sejajar dengan sudut Hajar Aswad seraya memberi isyarat kepadanya)."
  },
  {
    id: 117,
    title: "Doa Antara Rukun Yamani dan Hajar Aswad",
    source: "HR. Abu Daud & Ahmad",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin: "Rabbanā ātinā fid-dunyā ḥasanah, wa fil-ākhirati ḥasanah, wa qinā 'ażāban-nār.",
    meaning: "Wahai Tuhan kami, berikanlah kepada kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka."
  },
  {
    id: 118,
    title: "Doa Ketika Berhenti di Bukit Safa dan Marwa",
    source: "HR. Muslim",
    arabic: "إِنَّ الصَّفَا وَالمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ، أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ. لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الأَحْزَابَ وَحْدَهُ",
    latin: "Innaṣ-ṣafā wal-marwata min sya'ā`irillāh, abda`u bimā bada`allāhu bih. Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai`in qadīr, anjaza wa'dah, wa naṣara 'abdah, wa hazamal-aḥzāba waḥdah.",
    meaning: "Sesungguhnya Safa dan Marwa adalah sebagian dari syiar-syiar Allah. Aku memulai dengan apa yang Allah mulai dengannya. Tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, milik-Nya kerajaan dan pujian dan Dia Maha Kuasa atas segala sesuatu. Dia telah menepati janji-Nya, menolong hamba-Nya, dan mengalahkan pasukan musuh sendirian."
  },
  {
    id: 119,
    title: "Doa Hari Arafah",
    source: "HR. Tirmidzi",
    arabic: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai`in qadīr.",
    meaning: "Sebaik-baik doa adalah doa pada hari Arafah, dan sebaik-baik apa yang aku dan para nabi sebelumku ucapkan adalah: Tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, milik-Nya kerajaan dan milik-Nya segala pujian, dan Dia Maha Kuasa atas segala sesuatu."
  },
  {
    id: 120,
    title: "Bacaan Zikir di Muzdalifah",
    source: "HR. Muslim",
    arabic: "اللهُ أَكْبَرُ، وَلَا إِلَهَ إِلَّا اللهُ، وَسُبْحَانَ اللهِ",
    latin: "Allāhu akbar, wa lā ilāha illallāh, wa subḥānallāh.",
    meaning: "Membaca takbir, tahlil, dan tasbih di Masy'aril Haram (Muzdalifah) seraya menghadap kiblat dan berdoa hingga fajar merekah terang."
  },
  {
    id: 121,
    title: "Bertakbir Ketika Melontar Jamrah Untuk Setiap Kerikil",
    source: "HR. Bukhari & Muslim",
    arabic: "اللهُ أَكْبَرُ",
    latin: "Allāhu akbar.",
    meaning: "Membaca takbir 'Allāhu Akbar' pada setiap kali melontarkan satu kerikil di ketiga jamrah (Ula, Wustha, dan Aqabah)."
  },
  {
    id: 122,
    title: "Doa Ketika Takjub dan Menyaksikan Sesuatu Yang Menyenangkan",
    source: "HR. Bukhari & Muslim",
    arabic: "سُبْحَانَ اللهِ / اللهُ أَكْبَرُ",
    latin: "Subḥānallāh. / Allāhu akbar.",
    meaning: "Maha Suci Allah! / Allah Maha Besar! (Membaca tasbih atau takbir saat merasa takjub atau melihat perkara yang mengagumkan)."
  },
  {
    id: 123,
    title: "Sikap Orang Yang Mendapatkan Perkara Menyenangkan",
    source: "HR. Abu Daud, Tirmidzi & Ibnu Majah",
    arabic: "خَرَّ سَاجِدًا شُكْرًا لِلَّهِ تَعَالَى",
    latin: "Kharra sājidan syukran lillāhi ta'ālā.",
    meaning: "Nabi صلى الله عليه وسلم apabila mendapatkan perkara yang menggembirakan atau diberi kabar baik, beliau spontan tersungkur sujud sebagai ungkapan syukur kepada Allah Ta'ala (sujud syukur)."
  },
  {
    id: 124,
    title: "Tindakan dan Doa Orang Yang Merasakan Sakit di Tubuhnya",
    source: "HR. Muslim",
    arabic: "بِسْمِ اللهِ (ثَلَاثًا)، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعَ مَرَّاتٍ)",
    latin: "Bismillāh (3x), a'ūżu billāhi wa qudratihī min syarri mā ajidu wa uḥāżir (7x).",
    meaning: "Letakkan tanganmu pada bagian tubuh yang terasa sakit, lalu ucapkan: 'Bismillāh' tiga kali, kemudian bacalah tujuh kali: 'Aku berlindung kepada Allah dan kekuasaan-Nya dari keburukan yang aku rasakan dan aku khawatirkan'."
  },
  {
    id: 125,
    title: "Doa Orang Yang Khawatir Akan Menimpa Sesuatu Dengan Pandangan Matanya ('Ain)",
    source: "HR. Ahmad & Ibnu Majah",
    arabic: "اللَّهُمَّ بَارِكْ فِيهِ (أَوْ: مَاشَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ)",
    latin: "Allāhumma bārik fīhi (atau: Mā syā`allāhu lā quwwata illā billāh).",
    meaning: "Apabila seseorang melihat sesuatu yang membuatnya takjub pada saudaranya, dirinya, atau hartanya, hendaknya ia mendoakan keberkahan untuknya: Ya Allah berkahilah padanya, agar pandangan matanya ('ain) tidak mendatangkan bahaya."
  },
  {
    id: 126,
    title: "Bacaan Ketika Merasa Takut",
    source: "HR. Bukhari & Muslim",
    arabic: "لَا إِلَهَ إِلَّا اللهُ",
    latin: "Lā ilāha illallāh.",
    meaning: "Tidak ada tuhan yang berhak disembah selain Allah."
  },
  {
    id: 127,
    title: "Apa yang diucapkan ketika menyembelih (Żabh atau Nahr)",
    source: "HR. Bukhari & Muslim",
    arabic: "بِسْمِ اللهِ وَاللهُ أَكْبَرُ، اللَّهُمَّ مِنْكَ وَلَكَ، اللَّهُمَّ تَقَبَّلْ مِنِّي",
    latin: "Bismillāhi wallāhu akbar, allāhumma minka wa laka, allāhumma taqabbal minnī.",
    meaning: "Dengan nama Allah dan Allah Maha Besar. Ya Allah, kurban ini dari-Mu dan untuk-Mu. Ya Allah terimalah kurban ini dariku."
  },
  {
    id: 128,
    title: "Bacaan Untuk Menolak Tipu Daya Setan",
    source: "HR. Ahmad & Malik",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ مِنْ شَرِّ مَا خَلَقَ، وَبَرَأَ وَذَرَأَ، وَمِنْ شَرِّ مَا يَنْزِلُ مِنَ السَّمَاءِ، وَمِنْ شَرِّ مَا يَعْرُجُ فِيهَا، وَمِنْ شَرِّ مَا ذَرَأَ فِي الأَرْضِ، وَمِنْ شَرِّ مَا يَخْرُجُ مِنْهَا، وَمِنْ شَرِّ فِتَنِ اللَّيْلِ وَالنَّهَارِ، وَمِنْ شَرِّ كُلِّ طَارِقٍ إِلَّا طَارِقًا يَطْرُقُ بِخَيْرٍ يَا رَحْمَنُ",
    latin: "A'ūżu bi kalimātillāhit-tāmmātillatī lā yujāwizuhunna barruw wa lā fājirum min syarri mā khalaqa, wa bara`a wa żara`a, wa min syarri mā yanzilu minas-samā`i wa min syarri mā ya'ruju fīhā, wa min syarri mā żara`a fil-arḍi wa min syarri mā yakhruju minhā, wa min syarri fitanil-laili wan-nahār, wa min syarri kulli ṭāriqin illā ṭāriqan yaṭruqu bikhairin yā Raḥmān.",
    meaning: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna, yang tidak dapat ditembus oleh orang yang berbakti maupun orang yang durhaka, dari kejahatan apa yang telah Dia ciptakan dan Dia jadikan, dari kejahatan apa yang turun dari langit dan apa yang naik ke dalamnya, dari kejahatan apa yang tumbuh di bumi dan apa yang keluar darinya, dari kejahatan fitnah malam dan siang, serta dari kejahatan setiap yang datang di waktu malam kecuali yang datang dengan membawa kebaikan, wahai Tuhan Yang Maha Pengasih."
  },
  {
    id: 129,
    title: "Istigfar dan Tobat",
    source: "HR. Bukhari & Muslim",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ (مِائَةَ مَرَّةٍ فِي اليَوْمِ)",
    latin: "Astagfirullāha wa atūbu ilaih (100x).",
    meaning: "Aku memohon ampunan kepada Allah dan bertobat kepada-Nya (dibaca seratus kali dalam sehari, karena Rasulullah صلى الله عليه وسلم senantiasa beristigfar dan bertobat setiap hari)."
  },
  {
    id: 130,
    title: "Keutamaan Tasbih, Tahmid, Tahlil, dan Takbir",
    source: "HR. Bukhari & Muslim",
    arabic: "سُبْحَانَ اللهِ، وَالحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ / سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ العَظِيمِ",
    latin: "Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar. / Subḥānallāhi wa biḥamdih, subḥānallāhil-'aẓīm.",
    meaning: "Maha Suci Allah, segala puji bagi Allah, tiada tuhan selain Allah, dan Allah Maha Besar. / Dua kalimat yang ringan di lisan, berat di timbangan, dan dicintai oleh Ar-Rahman: Maha Suci Allah dan dengan memuji-Nya, Maha Suci Allah Yang Maha Agung."
  },
  {
    id: 131,
    title: "Bagaimana Tata Cara Nabi Bertasbih?",
    source: "HR. Abu Daud & Tirmidzi",
    arabic: "رَأَيْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَعْقِدُ التَّسْبِيحَ بِيَمِينِهِ",
    latin: "Ra`aitu rasūlallāhi ṣallallāhu 'alaihi wa sallama ya'qidut-tasbīḥa biyamīnih.",
    meaning: "Aku melihat Rasulullah صلى الله عليه وسلم menghitung bacaan tasbih dengan menggunakan jari-jemari tangan kanannya."
  },
  {
    id: 132,
    title: "Beberapa Kebaikan dan Adab Umum",
    source: "HR. Bukhari & Muslim",
    arabic: "إِذَا كَانَ جُنْحُ اللَّيْلِ فَكُفُّوا صِبْيَانَكُمْ، وَأَغْلِقُوا الأَبْوَابَ وَاذْكُرُوا اسْمَ اللَّهِ، وَأَطْفِئُوا مَصَابِيحَكُمْ وَاذْكُرُوا اسْمَ اللَّهِ، وَأَوْكُوا قِرَبَكُمْ وَاذْكُرُوا اسْمَ اللَّهِ، وَخَمِّرُوا آنِيَتَكُمْ وَاذْكُرُوا اسْمَ اللَّهِ",
    latin: "Iżā kāna junḥul-laili fakuffū ṣibyānakum, wa agliqul-abwāba ważkurusmallāh, wa aṭfi`ū maṣābīḥakum ważkurusmallāh, wa awkū qirabakum ważkurusmallāh, wa khammirū āniyatakum ważkurusmallāh.",
    meaning: "Apabila malam telah menjelang, tahanlah anak-anak kecil kalian (di dalam rumah), tutuplah pintu-pintu seraya menyebut nama Allah, padamkanlah lampu-lampu kalian seraya menyebut nama Allah, ikatlah tempat air kalian seraya menyebut nama Allah, dan tutuplah bejana-bejana kalian seraya menyebut nama Allah walaupun hanya dengan membentangkan sebatang kayu di atasnya."
  }
];