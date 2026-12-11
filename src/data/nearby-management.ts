const asi = 'https://tspasibhopal.nic.in/temple/list_of_temples.html';
const park = 'https://kangervalley.cg.nic.in/';
const forest = 'कांगेर घाटी राष्ट्रीय उद्यान प्रशासन';
const archaeology = 'भारतीय पुरातत्व सर्वेक्षण, रायपुर मंडल';

export const management: Partial<Record<string, { authority: string; scope: string; source: string }>> = {
  narayanpal: { authority: archaeology, scope: 'नारायणपाल के विष्णु मंदिर का स्थापत्य केंद्रीय संरक्षण सूची में है। पुरातात्विक संरक्षण के लिए रायपुर मंडल का नाम सूची में दर्ज है।', source: asi },
  mama: { authority: archaeology, scope: 'बारसूर के मामा-भांजा मंदिर और उसके पुरातात्विक उद्यान की देखरेख भारतीय पुरातत्व सर्वेक्षण के कार्यों में शामिल है।', source: 'https://asi.nic.in/admin/tender/download/1113#page=4' },
  chandraditya: { authority: archaeology, scope: 'बारसूर के चंद्रादित्य मंदिर को केंद्रीय संरक्षण सूची में अलग स्मारक के रूप में दर्ज किया गया है।', source: asi },
  'barsur-ganesh': { authority: archaeology, scope: 'गणेश प्रतिमाओं वाला परिसर बारसूर के केंद्रीय संरक्षित स्थलों में अलग से दर्ज है।', source: asi },
  samlur: { authority: archaeology, scope: 'समलूर का कारली महादेव मंदिर केंद्रीय संरक्षित स्मारक है। गाँव में नियमित पूजा भी होती है।', source: asi },
  danteshwari: { authority: archaeology, scope: 'संगम स्थित दंतेश्वरी मंदिर की पुरातात्विक देखरेख रायपुर मंडल के अधीन है। दर्शन और पूजा के लिए मंदिर में लगे निर्देश देखें।', source: 'https://asi.nic.in/admin/tender/download/1279#page=5' },
  battisa: { authority: 'छत्तीसगढ़ संस्कृति एवं पुरातत्व संचालनालय', scope: 'बारसूर के बत्तीसा मंदिर का संरक्षण राज्य के पुरातत्व संचालनालय के अधीन है। साझा मंडप और दोनों गर्भगृह इसी संरक्षित परिसर में हैं।', source: 'https://iitbhilai.ac.in/index.php?pid=barsur_reports' },
  gobrahin: { authority: archaeology, scope: 'गढ़ धनौरा के ईंट के टीले केंद्रीय स्मारक सूची में हैं। यह संरक्षण सूची टीले के लिए है। दर्शन की व्यवस्था के लिए परिसर के निर्देश देखें।', source: 'https://sansad.in/getFile/annex/271/AU2190_FeO9QP.pdf?source=pqars#page=2' },
  'kanger-valley': { authority: forest, scope: 'प्रशासन वन क्षेत्र, प्रवेश और अधिकृत भ्रमण मार्ग की व्यवस्था करता है। जिस गुफा या झरने को जोड़ना हो, उसका खुला प्रवेश कार्यालय से पूछें।', source: park },
  tirathgarh: { authority: forest, scope: 'तीरथगढ़ कांगेर घाटी के वन भ्रमण क्षेत्र में है। जलप्रपात की ओर खुले मार्ग और सीढ़ियों के लिए स्थल के निर्देश लागू होते हैं।', source: park },
  kotumsar: { authority: forest, scope: 'उद्यान प्रशासन गुफा की पहुँच और निर्देशित भ्रमण की जानकारी देता है। गाइड से सीढ़ियों और अंदर के खुले हिस्से का क्रम समझें।', source: park },
  kailash: { authority: forest, scope: 'मिलकुलवाड़ा की ओर कैलाश गुफा उद्यान क्षेत्र में है। प्रवेश और अंदर का मार्ग पार्क की अनुमति के अनुसार चुनें।', source: park },
  dandak: { authority: forest, scope: 'दंडक गुफा उद्यान क्षेत्र में है। इसके दो कक्षों के भ्रमण के लिए उपलब्ध गाइड और खुले हिस्से उद्यान से पूछें।', source: park },
  'kanger-dhara': { authority: forest, scope: 'कांगेर धारा को उद्यान अपने भ्रमण स्थलों में रखता है। कोटमसर प्रवेश से उसी दिन का अधिकृत मार्ग पूछें।', source: park },
  'bhainsa-darha': { authority: forest, scope: 'भैंसा दरहा उद्यान के पूर्वी वनक्षेत्र में स्थित है। वन्यजीव वाले इस जलक्षेत्र तक पहुँच के लिए उद्यान प्रशासन से पूछें।', source: 'https://bastar.gov.in/en/tourist-place/kanger-ghati-national-park/' },
  'anthropological-museum': { authority: 'भारतीय मानव विज्ञान सर्वेक्षण', scope: 'धरमपुरा में सर्वेक्षण का स्थानीय केंद्र संग्रहालय और उसके प्रदर्शनों का संचालन करता है। दीर्घा के नियम स्वागत कक्ष से पूछें।', source: 'https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/jagdalpur/anthropological-museum.html' },
  'ramakrishna-ashrama': { authority: 'रामकृष्ण मिशन', scope: 'रामकृष्ण मिशन नारायणपुर परिसर की शैक्षिक, स्वास्थ्य और प्रशिक्षण सेवाएँ चलाता है। आगंतुक अपने भ्रमण की अनुमति मुख्य कार्यालय से लें।', source: 'https://narayanpur.gov.in/en/tourist-place/ramkrishna-mishan-ashram/' },
  'dalpat-sagar': { authority: 'जगदलपुर नगर निगम', scope: 'नगर निगम दलपत सागर की सफाई और संरक्षण का काम करता है। नागरनार इस्पात संयंत्र ने सफाई परियोजना में आर्थिक सहयोग दिया है।', source: 'https://www.lokmanjari.com/chhattisgarh.php?articleid=4873' },
  'ganga-munda': { authority: 'जगदलपुर नगर निगम', scope: 'गंगा मुंडा के तट की सफाई और प्रकाश व्यवस्था में नगर निगम की भूमिका है। छठ जैसे अवसरों पर स्थानीय समुदाय भी तट की सफाई में भाग लेता है।', source: 'https://www.thegazette.in/2021/10/blog-post_27.html' },
  dholkal: { authority: 'दंतेवाड़ा जिला प्रशासन', scope: 'जिला प्रशासन ने ढोलकाल की पर्यटन पहुँच विकसित की और गाइड की व्यवस्था का उल्लेख अपनी स्थल जानकारी में किया है।', source: 'https://dantewada.nic.in/en/gallery/dholkal-ganesh/' },
  tatamari: { authority: 'केशकाल वनमंडल', scope: 'टाटामारी का प्रकृति पर्यटन केंद्र केशकाल वनमंडल के अधीन है। केंद्र की कुछ सुविधाओं के संचालन की व्यवस्था अलग हो सकती है।', source: 'https://www.tenderdetail.com/Indian-Tenders/TenderNotice/58083332/60f0ffac26ce6cedb6e80f33ac82ccc4' },
  'keshkal-valley': { authority: 'छत्तीसगढ़ लोक निर्माण विभाग का राष्ट्रीय राजमार्ग प्रभाग', scope: 'केशकाल घाटी से गुजरने वाले राष्ट्रीय राजमार्ग 30 के घाट खंड की सड़क मरम्मत का काम इस विभाग के अधीन दर्ज है। यात्रा के समय सड़क पर लगे यातायात निर्देशों का पालन करें।', source: 'https://eprocure.gov.in/eprocure/app?component=view&page=WebTenderStatusLists&service=direct&sp=S57zDWNtDt7leOAiwd0ogLQ%3D%3D' },
};
