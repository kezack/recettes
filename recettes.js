// Données du carnet. Ingrédient : "dessin|quantité|nom|quantité en arabe|nom en arabe". "##fr|ar" ouvre un sous-titre.
// lu : ce que la page manuscrite dit de la cuisson ou du montage. voir : ce qui manque ou reste à confirmer. etapes : suggestions ajoutées.
// Recette tirée d'une vidéo : video (lien), auteur, captures (nombre d'images dans images/<id>/, une par étape de lu), conseils (ajouts qui ne sont pas dans la vidéo).
const CATS = [
["gateaux","Gâteaux et cakes","الكيك"],
["biscuits","Biscuits et gâteaux secs","الحلويات والبسكويت"],
["crepes","Crêpes, gaufres et beignets","البغرير والفطائر"],
["viennoiseries","Viennoiseries et feuilletés","المورقات والبريوش"],
["cremes","Crèmes et desserts","الكريمات والتحليات"],
["sale","Pains et salés","الخبز والمملحات"]];
const RECETTES = [
{id:"fondant",cat:"gateaux",fr:"Fondant au chocolat",ar:"فوندون الشوكولاتة",ing:`choc|75 g|chocolat noir|75 غ|شوكولا سوداء
butter|65 g|margarine|65 غ|مارغرين
yolk|1 œuf + 1 jaune||بيضة + صفار|
heap:sugar|70 g|sucre|70 غ|سكر
heap:cocoa|10 g|cacao|10 غ|كاكاو
heap:flour|15 g|farine|15 غ|فرينة`,
lu:[["Cuire à 220 °C, de 11 à 15 minutes, selon la consistance que vous aimez.","مدة الطهي من 11 إلى 15 دقيقة على 220 درجة، حسب القوام إلي تحبوه."]],
etapes:[["Préchauffer le four à 220 °C. Graisser des petits moules et les poudrer de cacao.","سخّن الفرن على 220 درجة. ادهن قوالب صغيرة ورشّها بالكاكاو."],["Faire fondre doucement le chocolat avec la margarine, puis laisser tiédir.","ذوّب الشوكولا مع المارغرين على نار هادئة، ثم اتركها تفتر."],["Fouetter l’œuf, le jaune et le sucre, puis verser le chocolat fondu.","اخفق البيضة والصفار مع السكر، ثم أضف الشوكولا المذوبة."],["Ajouter la farine et le cacao tamisés. Mélanger juste assez pour lisser la pâte.","أضف الفرينة والكاكاو بعد غربلتهما، واخلط فقط حتى يصبح الخليط أملس."],["Remplir les moules aux trois quarts et enfourner. Les bords doivent être pris et le centre encore souple.","املأ القوالب إلى ثلاثة أرباعها وأدخلها الفرن. يجب أن تتماسك الأطراف ويبقى الوسط طريًا."],["Attendre une minute, démouler et servir chaud.","انتظر دقيقة، ثم اقلب الفوندون وقدّمه ساخنًا."]]},
{id:"brownies",cat:"gateaux",fr:"Brownies",ar:"براونيز",ing:`egg:3|3 œufs||3 بيضات|
choc|200 g|chocolat noir|200 غ|شكلاطة سوداء
butter|125 g|beurre|125 غ|زبدة
heap:sugar|150 g|sucre|150 غ|سكر
heap:flour|60 g|farine|60 غ|دقيق
heap:cocoa|30 g|cacao amer|30 غ|كاكاو مر
bag:van|1 sachet|sucre vanillé|1|سكر فانيلا
pinch|1 pincée|sel|رشة|ملح`,
etapes:[["Préchauffer le four à 180 °C. Faire fondre le chocolat avec le beurre, puis laisser tiédir.", "سخّن الفرن على 180 درجة. ذوّب الشكلاطة مع الزبدة واتركها تفتر."], ["Fouetter les œufs avec le sucre et le sucre vanillé, puis ajouter le chocolat fondu.", "اخفق البيض مع السكر وسكر الفانيلا، ثم أضف الشكلاطة المذوبة."], ["Ajouter la farine, le cacao et le sel. Mélanger juste assez.", "أضف الدقيق والكاكاو والملح، واخلط قليلا فقط."], ["Verser dans un moule carré tapissé de papier cuisson et cuire 20 à 25 minutes. Le centre doit rester moelleux.", "اسكب الخليط في قالب مربع مبطن بورق الطهي واطهه من 20 إلى 25 دقيقة. يجب أن يبقى الوسط طريا."], ["Laisser refroidir avant de couper en carrés.", "اتركه يبرد قبل تقطيعه إلى مربعات."]]},
{id:"cake",cat:"gateaux",fr:"Cake au yaourt",ar:"كيكة",ing:`egg:2|2 œufs||2 بيضات|
glass:sugar|1 verre (100 g)|sucre|كأس (100 غ)|سكر
glass:oil|1 verre non plein (100 ml)|huile|كأس غير ممتلئ (100 ملل)|زيت
bag:van|Vanille||فانيلا|
yog|1 yaourt|nature|يوغورت|طبيعي
bag:lev|8 g|levure chimique|8 غ|خميرة الحلويات
pinch|1 pincée|sel|قبصة|ملح
glass:flour:2|180 g (2 verres)|farine|180 غ (2 كيسان)|دقيق`,
etapes:[["Préchauffer le four à 180 °C. Graisser et fariner un moule à cake.", "سخّن الفرن على 180 درجة. ادهن القالب ورشّه بالدقيق."], ["Fouetter les œufs avec le sucre, la vanille et le sel, jusqu’à ce que le mélange blanchisse.", "اخفق البيض مع السكر والفاني والملح حتى يصبح الخليط فاتح اللون."], ["Ajouter l’huile, puis le yaourt.", "أضف الزيت ثم اليوغورت."], ["Incorporer la farine et la levure tamisées, sans trop mélanger.", "أضف الدقيق والخميرة بعد غربلتهما دون الإكثار من الخلط."], ["Cuire 35 à 40 minutes. La lame d’un couteau doit ressortir sèche.", "اطهِ الكيكة من 35 إلى 40 دقيقة. يجب أن يخرج السكين جافا."]]},
{id:"cake-amandes-noix",cat:"gateaux",fr:"Cake aux amandes et aux noix",ar:"كيكة باللوز والگرگاع",ing:`egg:3|3 œufs||3 بيضات|
glass:oil|1 verre|huile|كأس|زيت
glass:sugar|1 verre|sucre|كأس|سكر
glass:milk|1 verre|lait|كأس|حليب
bag:van|8 g|vanille|8 غ|فانيليا
pinch|Sel||ملح|
bag:lev|16 g|levure chimique|16 غ|خميرة حلويات
glass:flour:2|1 à 2 verres|farine|من كأس إلى كأسين|دقيق
nuts|1 verre ½|amandes et noix moulues|كأس ونصف|لوز وگرگاع مطحون`,
etapes:[["Préchauffer le four à 180 °C et graisser un moule.", "سخّن الفرن على 180 درجة وادهن القالب."], ["Fouetter les œufs avec le sucre, la vanille et le sel, puis ajouter l’huile et le lait.", "اخفق البيض مع السكر والفانيليا والملح، ثم أضف الزيت والحليب."], ["Ajouter les amandes et les noix moulues.", "أضف اللوز والگرگاع المطحون."], ["Ajouter la levure et la farine petit à petit, jusqu’à une pâte épaisse qui coule encore.", "أضف الخميرة والدقيق شيئا فشيئا حتى تحصل على خليط كثيف لكنه سائل."], ["Cuire 35 à 45 minutes et vérifier avec la lame d’un couteau.", "اطهِ الكيكة من 35 إلى 45 دقيقة وتأكد بواسطة سكين."]]},
{id:"cake-pommes",cat:"gateaux",fr:"Cake aux pommes",ar:"كيكة بالتفاح",ing:`egg:2|2 œufs||بيضتان|
glass:oil|¾ de verre (150 ml)|huile|كأس إلا ربع (150 ملل)|زيت
glass:sugar|¾ de verre (125 g)|sucre|كأس إلا ربع (125 غ)|سكر
yog|1 pot (110 g)|yaourt à la pêche|علبة (110 غ)|ياغورت بنكهة الخوخ
bag:lev|2 sachets (16 g, soit 2 c. à café)|levure chimique|2 أكياس (16 غ، ملعقتان صغيرتان)|خميرة كيماوية
bag:van|1 sachet (7 g)|vanille|كيس (7 غ)|فانيلا
lemon|Zeste de citron||مبشور حامضة|
pinch|Un peu|sel|القليل|ملح
spoon:vin|1 c. à soupe|vinaigre|ملعقة كبيرة|خل
apple|Pommes + jus de citron||تفاح + عصير حامض|
spoon:starch|1 c. à soupe|fécule|ملعقة كبيرة|نشا`,
voir:["La page n’indique pas de farine.","الورقة لا تذكر الدقيق."],
etapes:[["Préchauffer le four à 180 °C. Couper les pommes et les mélanger avec le jus de citron et la fécule.", "سخّن الفرن على 180 درجة. قطّع التفاح واخلطه مع عصير الحامض والنشا."], ["Fouetter les œufs avec le sucre, la vanille, le zeste et le sel, puis ajouter l’huile et le yaourt.", "اخفق البيض مع السكر والفانيلا والمبشور والملح، ثم أضف الزيت والياغورت."], ["Ajouter la farine (quantité à compléter) et la levure tamisées, puis le vinaigre.", "أضف الدقيق (الكمية غير مذكورة) والخميرة بعد غربلتهما، ثم الخل."], ["Verser dans un moule graissé et poser les pommes dessus.", "اسكب الخليط في قالب مدهون وضع التفاح فوقه."], ["Cuire 40 à 45 minutes et vérifier avec la lame d’un couteau.", "اطهِ الكيكة من 40 إلى 45 دقيقة وتأكد بواسطة سكين."]]},
{id:"cake-pommes-2",cat:"gateaux",fr:"Cake aux pommes (2)",ar:"كيكة بالتفاح (2)",ing:`heap:sugar|60 g|sucre en poudre|60 غ|سكر سنيدة
egg:1|1 œuf||بيضة واحدة|
pinch|1 pincée|sel|قبصة|ملح
bag:van|Vanille||فانيلا|`,
voir:["La page s’arrête là : les pommes, la farine et la suite manquent.","الوصفة غير كاملة في الورقة: ينقصها التفاح والدقيق والباقي."]},
{id:"cake-pommes-3",cat:"gateaux",fr:"Cake aux 6 pommes",ar:"كيكة 6 تفاحات",ing:`apple|6 pommes||6 تفاحات|
egg:2|2 œufs||بيضتان|
heap:sugar|150 g|sucre|150 غ|سكر
bag:van|1 grande|vanille|1 كبيرة|فانيلا
glass:oil|100 ml|huile|100 ملل|زيت
glass:milk|200 ml|lait|200 ملل|حليب
heap:flour|250 g|farine|250 غ|دقيق
bag:lev|1 paquet|levure chimique|كيس|خميرة الحلويات`,
lu:[["Mettre au four 50 minutes à 180 degrés.","تدخل الفرن 50 دقيقة على 180 درجة."]],
voir:["« 1 grande de vanille » : cuillère ou sachet ? La page ne le dit pas.","« 1 grande de vanille »: ملعقة أو كيس؟ الورقة لا توضح."],
etapes:[["Préchauffer le four à 180 °C. Éplucher les pommes et les couper en morceaux.", "سخّن الفرن على 180 درجة. قشّر التفاح وقطّعه."], ["Fouetter les œufs avec le sucre et la vanille, puis ajouter l’huile et le lait.", "اخفق البيض مع السكر والفانيلا، ثم أضف الزيت والحليب."], ["Incorporer la farine et la levure tamisées.", "أضف الدقيق والخميرة بعد غربلتهما."], ["Mélanger les pommes à la pâte, verser dans un moule graissé, puis cuire comme indiqué sur la page.", "اخلط التفاح مع العجين واسكبه في قالب مدهون، ثم اطهه كما في الورقة."]]},
{id:"cake-orange",cat:"gateaux",fr:"Cake à l’orange",ar:"كيكة البرتقال",ing:`egg:4|4 œufs||4 بيضات|
glass:oil|120 g|huile|120 غ|الزيت
glass:orange|150 g|jus d’orange|150 غ|عصير البرتقال
heap:starch|75 g|fécule|75 غ|النشا
heap:sugar|150 g|sucre|150 غ|السكر
pinch|1 pincée|sel|قبصة|الملح
heap:flour|300 g|farine|300 غ|الدقيق
bag:lev|1 ½|levure|خميرة ونصف|
yog|1 yaourt|vanille|ياغورت|فاني`,
lu:[["Cuire 50 minutes à 175 degrés.","درجة الحرارة 175، مدة 50 دقيقة."]],
etapes:[["Préchauffer le four à 175 °C et graisser un moule.", "سخّن الفرن على 175 درجة وادهن القالب."], ["Fouetter les œufs avec le sucre et le sel, jusqu’à ce que le mélange mousse.", "اخفق البيض مع السكر والملح حتى يصبح الخليط رغويا."], ["Ajouter l’huile, le jus d’orange et le yaourt.", "أضف الزيت وعصير البرتقال والياغورت."], ["Incorporer la farine, la fécule et la levure tamisées.", "أضف الدقيق والنشا والخميرة بعد غربلتها."], ["Verser dans le moule et cuire comme indiqué sur la page.", "اسكب الخليط في القالب واطهه كما في الورقة."]]},
{id:"cake-marbre",cat:"gateaux",fr:"Cake marbré",ar:"كيك رخامي",ing:`egg:3|3 œufs||3 بيضات|
heap:sugar|90 g|sucre|90 غ|سكر
yog|1 pot|yaourt nature, nature sucré ou à la vanille|علبة|ياغورت طبيعي أو محلى أو بالفانيلا
glass:oil|75 ml|huile ou beurre fondu|75 ملل|زيت أو زبدة ذائبة
bag:lev|14 g|levure chimique, tamisée|14 غ|خميرة الحلويات مغربلة
bag:van|1 sachet|sucre vanillé, ou 1 c. à soupe d’extrait de vanille|كيس|سكر فانيلا أو ملعقة كبيرة من خلاصة الفانيلا
heap:flour|150 g|farine, tamisée|150 غ|دقيق مغربل
heap:flour|15 g|farine, tamisée|15 غ|دقيق مغربل
heap:cocoa|15 g|cacao non sucré, tamisé|15 غ|كاكاو بدون سكر مغربل`,
lu:[["Moule de 27 cm. Ici, c’est un moule en silicone de chez Action, à 2,99 €.","قالب 27 سم. هنا قالب سيليكون من Action بثمن 2,99 €."],["Cuire à 170° pendant 50 min ou plus.","الطهي على 170 درجة لمدة 50 دقيقة أو أكثر."]],
etapes:[["Préchauffer le four à 170 °C. Fouetter les œufs, le sucre et le sucre vanillé.", "سخّن الفرن على 170 درجة. اخفق البيض والسكر وسكر الفانيلا."], ["Ajouter le yaourt et l’huile, puis partager le mélange en deux, avec une part un peu plus grande.", "أضف الياغورت والزيت، ثم قسّم الخليط إلى جزأين أحدهما أكبر قليلا."], ["Répartir la levure entre les deux. Ajouter le cacao et 15 g de farine dans la petite part, et le reste de la farine dans la grande, en ajustant pour obtenir la même épaisseur.", "وزّع الخميرة على الجزأين. أضف الكاكاو و15 غ من الدقيق إلى الجزء الصغير، وباقي الدقيق إلى الكبير، حتى يكون لهما نفس القوام."], ["Verser les deux pâtes en alternance, puis passer un couteau dedans pour marbrer.", "اسكب الخليطين بالتناوب، ثم مرّر سكينا داخلهما لتشكيل الرخام."], ["Cuire comme indiqué sur la page et vérifier avec la lame d’un couteau.", "اطهِ الكيك كما في الورقة وتأكد بواسطة سكين."]]},
{id:"gateau-chocolat",cat:"gateaux",fr:"Gâteau au chocolat",ar:"كيكة الشوكولا",ing:`egg:3|3 œufs||3 بيضات|
heap:sugar|100 g|sucre|100 غ|سكر
bag:van|1 sachet|sucre vanillé|كيس|سكر فانيلا
glass:oil|5 cl|huile végétale|5 سل|زيت نباتي
yog|1 pot (120 g)|yaourt à la vanille|علبة (120 غ)|ياغورت بالفانيلا
choc|200 g|chocolat noir|200 غ|شوكولا سوداء
pinch|1 pincée|sel|قبصة|ملح
heap:flour|180 g|farine|180 غ|دقيق
bag:lev|1 sachet|levure chimique|كيس|خميرة الحلويات
heap:sugar|Sucre glace|noté en marge|سكر كلاص|مكتوب في الهامش`,
lu:[["Après le yaourt, faire fondre le chocolat noir au micro-ondes et l’ajouter à la préparation.","بعد الياغورت تذوب الشوكولا السوداء في الميكروويف وتضاف إلى الخليط."],["Ajouter le sel, la farine et la levure chimique.","يضاف الملح والدقيق وخميرة الحلويات."],["Placer au four 25 minutes à 180 degrés.","تدخل الفرن 25 دقيقة على 180 درجة."]],
etapes:[["Préchauffer le four à 180 °C et graisser un moule.", "سخّن الفرن على 180 درجة وادهن القالب."], ["Fouetter les œufs avec le sucre et le sucre vanillé, puis ajouter l’huile et le yaourt.", "اخفق البيض مع السكر وسكر الفانيلا، ثم أضف الزيت والياغورت."], ["Continuer comme indiqué sur la page, en tamisant la farine et la levure.", "تابع كما في الورقة، مع غربلة الدقيق والخميرة."], ["Laisser refroidir, puis saupoudrer de sucre glace.", "اترك الكيكة تبرد، ثم رشّها بسكر كلاص."]]},
{id:"cupcakes",cat:"gateaux",fr:"Cupcakes au yaourt",ar:"كاب كيكة",ing:`egg:2|2 œufs||بيضتان|
yog|1 pot|yaourt nature|علبة|ياغورت طبيعي
yog:sugar|1 pot|sucre|علبة|سكر
yog:oil|1 pot non plein|mélange d’huile ou de beurre|علبة غير مملوءة|خليط الزيت أو الزبدة
bag:lev|12 g (1 sachet ½ ou 1 c. à café)|levure chimique|12 غ (كيس ونصف أو ملعقة صغيرة)|خميرة كيماوية أو بيكن باودر
bag:van|1 sachet|vanille|كيس|فانيلا
lemon|Zeste de citron||مبشور حامضة|
pinch|Un peu|sel|القليل|ملح
yog:flour|3 pots (220 g)|farine|3 علب (220 غ)|دقيق`,
etapes:[["Préchauffer le four à 180 °C et placer des caissettes dans un moule.", "سخّن الفرن على 180 درجة وضع الأوراق في قالب الكاب كيك."], ["Fouetter les œufs avec le sucre, la vanille, le zeste et le sel.", "اخفق البيض مع السكر والفانيلا والمبشور والملح."], ["Ajouter le yaourt, puis l’huile ou le beurre fondu.", "أضف الياغورت، ثم الزيت أو الزبدة الذائبة."], ["Incorporer la farine et la levure tamisées, sans trop mélanger.", "أضف الدقيق والخميرة بعد غربلتهما دون الإكثار من الخلط."], ["Remplir les caissettes aux deux tiers et cuire 18 à 20 minutes.", "املأ الأوراق إلى الثلثين واطهها من 18 إلى 20 دقيقة."]]},
{id:"cupcakes-nutella",cat:"gateaux",fr:"Cupcakes chocolat et Nutella",ar:"كاب كيك بالشكولاطة والنوتيلا",ing:`glass:sugar|⅔ de tasse (100 g)|sucre|2/3 كوب (100 غ)|سكر
egg:2|2 œufs||2 بيض|
glass:milk|½ tasse (100 ml)|lait|1/2 كوب (100 مل)|حليب
butter|⅔ de tasse (100 g)|beurre fondu|2/3 كوب (100 غ)|زبدة ذائبة
heap:flour|½ (150 g)|farine|1/2 (150 غ)|طحين
spoon:cocoa|2 c. à soupe (30 g)|cacao amer brut|2 ملاعق كبار (30 غ)|كاكاو مر خام
spoon:starch|½ c. à café (7 g)|ingrédient non précisé|1/2 ملعقة صغيرة (7 غ)|غير محدد
choc|100 g|chocolat|100 غ|شكلاطة
jar:nut|Pâte à tartiner ou Nutella||شكلاطة الدهن أو النوتيلا|`,
voir:["« ½ c. à café = 7 g » n’a pas de nom sur la page. C’est sans doute la levure chimique.","« 1/2 ملعقة صغيرة = 7 غ » بلا اسم في الورقة، والأرجح أنها خميرة الحلويات."],
etapes:[["Préchauffer le four à 180 °C et placer des caissettes dans un moule.", "سخّن الفرن على 180 درجة وضع الأوراق في قالب الكاب كيك."], ["Fouetter les œufs avec le sucre, puis ajouter le lait et le beurre fondu.", "اخفق البيض مع السكر، ثم أضف الحليب والزبدة الذائبة."], ["Ajouter la farine, le cacao et les 7 g de l’ingrédient à confirmer. Mélanger, puis ajouter le chocolat en morceaux.", "أضف الطحين والكاكاو و7 غ من المكوّن غير المحدد. اخلط، ثم أضف الشكلاطة مقطعة."], ["Remplir les caissettes aux deux tiers et cuire 18 à 20 minutes.", "املأ الأوراق إلى الثلثين واطهها من 18 إلى 20 دقيقة."], ["Laisser refroidir, puis décorer avec la pâte à tartiner.", "اتركها تبرد، ثم زيّنها بشكلاطة الدهن."]]},
{id:"madeleines",cat:"gateaux",fr:"Madeleines",ar:"مادلين",pour:["Pour 15 madeleines","15 حبة"],ing:`egg:2|2 œufs||بيضتان|
heap:sugar|100 g|sucre|100 غ|سكر
bag:lev|4 g|levure chimique|4 غ|خميرة الحلويات
heap:flour|120 g|farine|120 غ|دقيق
butter|100 g|beurre fondu|100 غ|زبدة ذائبة
choc|1 tablette|chocolat noir|لوحة|شوكولا سوداء`,
lu:[["Utiliser un moule en silicone Guy Demarle.","استعمال قالب سيليكون Guy Demarle."],["Placer les madeleines 10 min au congélateur, ou 2 h au réfrigérateur.","توضع المادلين 10 دقائق في المجمد، أو ساعتين في الثلاجة."],["Les enfourner 5 minutes à 230 degrés, puis baisser le four à 180 degrés et poursuivre la cuisson 8 à 10 minutes.","تدخل الفرن 5 دقائق على 230 درجة، ثم تخفض الحرارة إلى 180 درجة ويستمر الطهي من 8 إلى 10 دقائق."]],
etapes:[["Fouetter les œufs avec le sucre, puis ajouter la farine et la levure tamisées.", "اخفق البيض مع السكر، ثم أضف الدقيق والخميرة بعد غربلتهما."], ["Ajouter le beurre fondu tiède et remplir le moule aux trois quarts.", "أضف الزبدة الذائبة الفاترة واملأ القالب إلى ثلاثة أرباعه."], ["Suivre le repos au froid et la cuisson indiqués sur la page, puis démouler et laisser refroidir.", "اتبع التبريد والطهي كما في الورقة، ثم أخرج المادلين من القالب واتركها تبرد."], ["Faire fondre le chocolat, en mettre une fine couche dans les empreintes propres et y reposer les madeleines.", "ذوّب الشوكولا وضع طبقة رقيقة منها في القالب النظيف، ثم أعد المادلين فوقها."], ["Placer au froid jusqu’à ce que le chocolat durcisse, puis démouler.", "ضعها في البرد حتى تتصلب الشوكولا، ثم أخرجها من القالب."]]},
{id:"madeleines-chocolat",cat:"gateaux",fr:"Madeleines au chocolat faciles",ar:"مادلين سهلة بالشوكولا",pour:["Pour 30 pièces","30 حبة"],ing:`butter|200 g|beurre fondu froid|200 غ|زبدة ذائبة باردة
egg:3|3 œufs||3 بيضات|
heap:sugar|120 g|sucre en poudre|120 غ|سكر
glass:milk|60 g|lait|60 غ|حليب
jar:honey|30 g|miel|30 غ|عسل
heap:flour|180 g|farine T45 avec levure incorporée (1 sachet de levure chimique)|180 غ|دقيق T45 بالخميرة (كيس خميرة حلويات)
pinch|1 pincée|sel|قبصة|ملح
heap:cocoa|25 g|cacao amer (type Van Houten)|25 غ|كاكاو مر (نوع Van Houten)`,
etapes:[["Fouetter les œufs avec le sucre et le miel, puis ajouter le lait.", "اخفق البيض مع السكر والعسل، ثم أضف الحليب."], ["Incorporer la farine, le cacao et le sel tamisés, puis le beurre fondu froid.", "أضف الدقيق والكاكاو والملح بعد غربلتها، ثم الزبدة الذائبة الباردة."], ["Couvrir et laisser reposer au moins 1 heure au réfrigérateur.", "غطِّ العجين واتركه يرتاح ساعة على الأقل في الثلاجة."], ["Remplir les moules aux trois quarts et cuire 10 à 12 minutes dans un four chaud à 200 °C.", "املأ القوالب إلى ثلاثة أرباعها واطهها من 10 إلى 12 دقيقة في فرن ساخن على 200 درجة."], ["Démouler dès la sortie du four.", "أخرجها من القالب مباشرة بعد الطهي."]]},
{id:"richbond",cat:"biscuits",fr:"Richbond",ar:"حلوة ريشبوند",ing:`egg:3|3 œufs||ثلاث بيضات|
glass:sugar|1 verre|sucre|كأس|سكر
glass:oil|1 verre|huile|كأس|زيت
lemon|Zeste de citron||قشور حامضة|
bag:van|Vanille||فانيلا|
pinch|Sel||ملح|
bag:lev|10 g|levure|10 غ|خميرة
heap:flour|500 à 600 g environ|farine, selon le mélange|تقريبا 500 إلى 600 غ|الدقيق حسب الخليط
##Pour la décoration|للتزيين
jar:jam|Confiture liquide||مربى سائل|
bottle|Eau de fleur d’oranger||ماء الزهر|
coco|Noix de coco||جوز الهند|`,
etapes:[["Fouetter les œufs avec le sucre, puis ajouter l’huile, le zeste, la vanille et le sel.", "اخفق البيض مع السكر، ثم أضف الزيت والقشور والفانيلا والملح."], ["Ajouter la levure et la farine petit à petit, jusqu’à une pâte souple qui ne colle pas.", "أضف الخميرة والدقيق شيئا فشيئا حتى تحصل على عجينة طرية لا تلتصق."], ["Former de petites boules de même taille et les cuire 10 à 12 minutes à 180 °C. Elles doivent rester claires.", "شكّل كريات صغيرة متساوية واطهها من 10 إلى 12 دقيقة على 180 درجة. يجب أن تبقى فاتحة اللون."], ["Chauffer la confiture avec un peu d’eau de fleur d’oranger et coller les boules deux par deux.", "سخّن المربى مع قليل من ماء الزهر وألصق الكريات اثنتين اثنتين."], ["Tremper chaque biscuit dans la confiture, puis le rouler dans la noix de coco.", "اغمس كل حلوة في المربى، ثم مرّرها في جوز الهند."]]},
{id:"ghriba-bahla",cat:"biscuits",fr:"Ghriba bahla",ar:"غريبة البهلة",ing:`butter|125 g|beurre|125 غ|الزبدة
glass:oil|1 verre|huile|كأس|زيت
glass:sugar|1 verre|sucre|كأس|سكر
glass:sesame|1 verre|sésame grillé|كأس|الزنجلان محمر
almond|1 verre|amandes grillées, concassées avec leur peau|كأس|اللوز محمر ومهرمش بقشورو
bag:lev|1 sachet (15 g)|levure chimique|كيس (15 غ)|خميرة الحلوى
bag:van|1 sachet|vanille|كيس|فاني
pinch|1 pincée|sel|قبصة|ملح
heap:flour|½ kilo|farine, selon le mélange|نصف كيلو|الدقيق حسب الخليط`,
etapes:[["Mélanger le beurre mou, l’huile et le sucre, puis ajouter le sésame, les amandes, la vanille et le sel.", "اخلط الزبدة الطرية والزيت والسكر، ثم أضف الزنجلان واللوز والفاني والملح."], ["Ajouter la levure et la farine petit à petit. La pâte reste friable, mais elle tient quand on la serre.", "أضف الخميرة والدقيق شيئا فشيئا. تبقى العجينة مفتتة لكنها تتماسك عند الضغط."], ["Former des boules bien serrées et les aplatir légèrement.", "شكّل كريات مضغوطة جيدا وابسطها قليلا."], ["Cuire environ 15 minutes à 180 °C, jusqu’à ce que le dessus craquelle.", "اطهها حوالي 15 دقيقة على 180 درجة حتى يتشقق سطحها."], ["Laisser refroidir avant de toucher, car elles sont fragiles à chaud.", "اتركها تبرد قبل لمسها لأنها هشة وهي ساخنة."]]},
{id:"fekkas",cat:"biscuits",fr:"Fekkas",ar:"الفقاص",ing:`heap:flour|500 à 550 g|farine|من 500 إلى 550 غ|الدقيق
glass:oil|150 ml|huile|150 ملل|الزيت
pinch|1 pincée|sel|رشة|ملح
heap:sugar|125 g|sucre|125 غ|سكر
spoon:sesame|2 cuillères|sésame|2 ملاعق|السمسم
bag:lev|12 g|levure|12 غ|الخميرة
almond|Amandes|facultatif|لوز|اختياري
egg:4|4 œufs||4 بيضات|`,
etapes:[["Fouetter les œufs avec le sucre et le sel, puis ajouter l’huile, le sésame et les amandes.", "اخفق البيض مع السكر والملح، ثم أضف الزيت والسمسم واللوز."], ["Ajouter la levure et la farine petit à petit, puis former des boudins.", "أضف الخميرة والدقيق شيئا فشيئا، ثم شكّل أصابع طويلة."], ["Cuire 15 à 20 minutes à 180 °C, sans trop dorer.", "اطهها من 15 إلى 20 دقيقة على 180 درجة دون أن تحمر كثيرا."], ["Laisser refroidir complètement, puis couper en tranches fines.", "اتركها تبرد تماما، ثم قطّعها إلى شرائح رقيقة."], ["Remettre les tranches au four à 160 °C, 10 à 15 minutes, pour les dorer et les sécher.", "أعد الشرائح إلى الفرن على 160 درجة من 10 إلى 15 دقيقة حتى تتحمر وتجف."]]},
{id:"fekkas-sesame",cat:"biscuits",fr:"Fekkas au sésame",ar:"فقاص بالزنجلان",ing:`heap:flour|500 g|farine blanche|500 غ|دقيق أبيض
glass:oil|½ verre (100 ml)|huile|نصف كأس (100 ملل)|زيت
butter|1 c. à soupe|beurre|ملعقة كبيرة|زبدة
glass:sugar|½ verre (75 g)|sucre|نصف كأس (75 غ)|سكر
glass:milk|½ verre (100 ml)|lait|نصف كأس (100 ملل)|حليب
bottle|½ verre (50 ml)|eau de fleur d’oranger|نصف كأس (50 ملل)|ماء الزهر
spoon:anis|1 c. à soupe|fenouil ou anis|ملعقة كبيرة|نافع أو حبة حلاوة
spoon:sesame|2 à 3 c. à soupe|sésame|2 حتى ل 3 معالق كبيرة|زنجلان أو السمسم
pinch|Sel||ملح|
bag:lev|1 sachet|levure chimique|كيس|خميرة الحلويات
spoon:yeast|1 c. à soupe|levure de boulanger|ملعقة كبيرة|خميرة الخبز
yolk|1 œuf + 1 jaune|pour dorer|بيضة وأصفر|للدهن
glass:water|½ verre environ, ou plus|eau tiède|تقريبا نصف كأس أو أكثر|ماء دافئ`,
etapes:[["Mélanger la farine, le sucre, le sel, le sésame, le fenouil et les deux levures.", "اخلط الدقيق والسكر والملح والزنجلان والنافع والخميرتين."], ["Ajouter l’huile, le beurre, l’œuf, le lait et l’eau de fleur d’oranger. Verser l’eau tiède petit à petit et pétrir.", "أضف الزيت والزبدة والبيضة والحليب وماء الزهر. اسكب الماء الدافئ شيئا فشيئا واعجن."], ["Former des boudins, couvrir et laisser lever environ 1 heure. Badigeonner de jaune d’œuf.", "شكّل أصابع طويلة، غطّها واتركها تختمر حوالي ساعة. ادهنها بأصفر البيض."], ["Cuire 20 minutes à 180 °C, laisser refroidir complètement, puis couper en tranches fines.", "اطهها 20 دقيقة على 180 درجة، اتركها تبرد تماما، ثم قطّعها إلى شرائح رقيقة."], ["Remettre les tranches au four à 160 °C jusqu’à ce qu’elles soient dorées et sèches.", "أعد الشرائح إلى الفرن على 160 درجة حتى تتحمر وتجف."]]},
{id:"krichlate",cat:"biscuits",fr:"Krichlate",ar:"قريشلات",ing:`heap:flour|500 g|farine|500 غ|دقيق
pinch|1 pincée|sel|قبيصة|الملح
heap:custard|40 g|poudre pour crème pâtissière|40 غ|بودرة لباتيسري
butter|50 g|beurre|50 غ|زبدة
glass:oil|70 g|huile|70 غ|زيت
bottle|50 g|eau de fleur d’oranger|50 غ|ماء زهر
glass:milk|200 g|lait|200 غ|حليب
heap:sugar|100 g|sucre en poudre|100 غ|سنيدة
bag:lev|Levure chimique et vanille||خمارة وفانيلا|
spoon:yeast|10 g|levure en grains|10 غ|خميرة حبيبات
spoon:anis|1 c. à soupe|anis et fenouil|م ك|حبة حلاوة ونافع
spoon:sesame|1 c. à soupe|sésame|م ك|زنجلان`,
etapes:[["Mélanger tous les ingrédients secs avec le sésame, l’anis et le fenouil.", "اخلط كل المكونات الجافة مع الزنجلان وحبة حلاوة والنافع."], ["Ajouter le beurre, l’huile et l’eau de fleur d’oranger, puis le lait tiède petit à petit. Pétrir jusqu’à une pâte souple.", "أضف الزبدة والزيت وماء الزهر، ثم الحليب الدافئ شيئا فشيئا. اعجن حتى تصبح العجينة طرية."], ["Couvrir et laisser lever environ 1 heure.", "غطّها واتركها تختمر حوالي ساعة."], ["Rouler de fins boudins et les couper en petits morceaux.", "شكّل حبالا رقيقة وقطّعها إلى قطع صغيرة."], ["Cuire 12 à 15 minutes à 180 °C, en remuant une fois, jusqu’à ce qu’ils soient dorés.", "اطهها من 12 إلى 15 دقيقة على 180 درجة مع تحريكها مرة واحدة حتى تتحمر."]]},
{id:"sables",cat:"biscuits",fr:"Sablés aux amandes",ar:"صابلي",ing:`butter|120 g|beurre|120 غ|زبدة
glass:sugar|½ tasse (50 g)|sucre glace|نصف كوب (50 غ)|سكر بودرة
bag:van|Vanille||فانيلا|
pinch|Sel||ملح|
glass:oil|⅓ de tasse (70 ml)|huile|ثلث كوب (70 مل)|زيت
yolk|1 œuf + 1 jaune||بيضة + صفار بيضة|
heap:almond|100 g|amandes moulues|100 غ|لوز مطحون
spoon:starch|2 cuillères (20 g)|fécule|2 ملاعق (20 غ)|نشا
bag:lev|½ sachet (4 g)|levure chimique|نصف كيس (4 غ)|خميرة الحلوى
glass:flour:3|3 tasses (350 g)|farine|3 أكواب (350 غ)|دقيق`,
voir:["Pour le sucre, « 60 g » est ajouté au stylo bleu à côté de « 50 g ». Lequel garder ?","بالنسبة للسكر، أضيف « 60 غ » بالقلم الأزرق بجانب « 50 غ ». أيهما الصحيح؟"],
etapes:[["Mélanger le beurre mou et le sucre glace, puis ajouter l’huile, l’œuf, le jaune, la vanille et le sel.", "اخلط الزبدة الطرية وسكر البودرة، ثم أضف الزيت والبيضة والصفار والفانيلا والملح."], ["Ajouter les amandes, la fécule, la levure, puis la farine petit à petit, sans trop travailler la pâte.", "أضف اللوز والنشا والخميرة، ثم الدقيق شيئا فشيئا دون عجن كثير."], ["Envelopper la pâte et la laisser 30 minutes au réfrigérateur.", "غلّف العجينة واتركها 30 دقيقة في الثلاجة."], ["Étaler sur 5 mm environ et découper des formes.", "ابسط العجينة بسمك 5 ملم تقريبا وقطّعها إلى أشكال."], ["Cuire 10 à 12 minutes à 170 °C. Les bords doivent à peine dorer.", "اطهها من 10 إلى 12 دقيقة على 170 درجة. يجب أن تتحمر الأطراف قليلا فقط."]]},
{id:"baghrir",cat:"crepes",fr:"Baghrir",ar:"بغريرة",ing:`glass:fino:2|2 verres|semoule fine (fino)|2 كؤوس|سميدة ناعمة (الفينو)
glass:semo|1 verre|semoule|كأس|سميدة
spoon:yeast|½ c. à soupe|levure de boulanger|نصف ملعقة كبيرة|خميرة خبز
spoon:sugar|1 c. à soupe|sucre|ملعقة كبيرة|سكر
pinch|½ c. à café|sel|نصف ملعقة صغيرة|ملح
glass:water:4|4 verres|eau tiède|4 كؤوس|ماء دافئ
spoon:vin|1 c. à soupe|vinaigre|ملعقة كبيرة|خل
bag:lev|1 sachet (10 g)|levure chimique|كيس (10 غ)|خميرة حلويات`,
voir:["Le 3e verre est noté « semoule » sans préciser laquelle. L’autre recette de baghrir met de la farine à cet endroit.","الكأس الثالث مكتوب « سميدة » دون تحديد النوع. وصفة البغرير الأخرى فيها دقيق بدلا منه."],
etapes:[["Mixer les semoules, l’eau tiède, la levure de boulanger, le sucre et le sel pendant 2 à 3 minutes.","اخلط السميدة والماء الدافئ وخميرة الخبز والسكر والملح في الخلاط من دقيقتين إلى 3 دقائق."],["Ajouter la levure chimique et le vinaigre, puis mixer encore quelques secondes.","أضف خميرة الحلويات والخل، واخلط بضع ثوانٍ أخرى."],["Couvrir et laisser reposer environ 30 minutes, jusqu’à ce que la surface fasse des bulles.","غطِّ الخليط واتركه يرتاح حوالي 30 دقيقة، حتى تظهر الفقاعات على السطح."],["Verser une louche dans une poêle antiadhésive, à feu moyen, sans matière grasse.","صبّ مغرفة من الخليط في مقلاة غير لاصقة على نار متوسطة، دون دهن."],["Cuire d’un seul côté, sans retourner, jusqu’à ce que le dessus soit sec et plein de trous.","اطهِ البغريرة من جهة واحدة دون قلبها، حتى يجف سطحها ويمتلئ بالثقوب."],["Laisser refroidir sans empiler, puis servir avec du beurre et du miel.","اتركها تبرد دون تكديسها، ثم قدّمها مع الزبدة والعسل."]]},
{id:"baghrir-2",cat:"crepes",fr:"Baghrir à la farine",ar:"بغرير",ing:`glass:flour|1 verre (130 g)|farine|كأس (130 غ)|دقيق
glass:fino:2|2 verres (260 g)|semoule fine|2 كؤوس (260 غ)|سميدة رقيقة
pinch|1 c. à café|sel|ملعقة صغيرة|ملح
spoon:yeast|1 c. à café|levure de boulanger|ملعقة صغيرة|خميرة الخبز
spoon:vin|1 c. à café|vinaigre|ملعقة صغيرة|خل
bag:lev|7 g|levure chimique|7 غ|خميرة كيماوية
glass:water:4|3 verres ½ (600 ml)|eau tiède|3 كؤوس ونصف (600 ملل)|ماء دافئ`,
etapes:[["Mixer la farine, la semoule, le sel, la levure de boulanger et l’eau tiède pendant 2 à 3 minutes.", "اخلط الدقيق والسميدة والملح وخميرة الخبز والماء الدافئ في الخلاط من دقيقتين إلى 3 دقائق."], ["Ajouter la levure chimique et le vinaigre, puis mixer quelques secondes.", "أضف الخميرة الكيماوية والخل، واخلط بضع ثوانٍ."], ["Couvrir et laisser reposer environ 30 minutes, jusqu’à voir des bulles.", "غطِّ الخليط واتركه يرتاح حوالي 30 دقيقة حتى تظهر الفقاعات."], ["Cuire chaque louche d’un seul côté, dans une poêle antiadhésive à feu moyen, jusqu’à ce que le dessus soit sec.", "اطهِ كل مغرفة من جهة واحدة في مقلاة غير لاصقة على نار متوسطة، حتى يجف السطح."], ["Laisser refroidir sans empiler, puis servir avec du beurre et du miel.", "اتركه يبرد دون تكديسه، ثم قدّمه مع الزبدة والعسل."]]},
{id:"pancakes",cat:"crepes",fr:"Pancakes",ar:"بان كيك",ing:`egg:1|1 œuf||بيضة|
spoon:sugar|2 cuillères ½|sucre|2 ملاعق ونصف|سكر
spoon:oil|2 cuillères ½|huile|2 ملاعق ونصف|زيت
heap:flour|125 g|farine|125 غ|فرينة
glass:milk|125 ml|lait|125 مل|حليب
spoon:yeast|½ cuillère|levure|نصف مغرف|خميرة`,
etapes:[["Fouetter l’œuf avec le sucre, puis ajouter l’huile et le lait.", "اخفق البيضة مع السكر، ثم أضف الزيت والحليب."], ["Ajouter la farine et la levure. Mélanger jusqu’à une pâte lisse, puis laisser reposer 10 minutes.", "أضف الفرينة والخميرة. اخلط حتى يصبح الخليط أملس، ثم اتركه يرتاح 10 دقائق."], ["Verser une petite louche dans une poêle légèrement huilée, à feu moyen.", "اسكب مغرفة صغيرة في مقلاة مدهونة قليلا على نار متوسطة."], ["Retourner quand des bulles apparaissent, puis cuire l’autre côté environ 1 minute.", "اقلب البان كيك عندما تظهر الفقاعات، ثم اطهِ الجهة الأخرى حوالي دقيقة."]]},
{id:"pancakes-banane",cat:"crepes",fr:"Pancakes à la banane",ar:"بان كيك بالموز",ing:`banana|1 banane||موزة|
glass:milk|150 ml|lait|150 ملل|حليب
bag:van|1 sachet|sucre vanillé|كيس|سكر فانيلا
spoon:flour|7 c. à soupe (150 g)|farine|7 ملاعق كبيرة (150 غ)|دقيق
egg:2|2 œufs||بيضتان|
bag:lev|1 c. à café|levure chimique|ملعقة صغيرة|خميرة الحلويات`,
etapes:[["Écraser la banane, puis la fouetter avec les œufs, le sucre vanillé et le lait.", "اهرس الموزة، ثم اخفقها مع البيض وسكر الفانيلا والحليب."], ["Ajouter la farine et la levure. Mélanger juste assez, puis laisser reposer 10 minutes.", "أضف الدقيق والخميرة. اخلط قليلا فقط، ثم اترك الخليط يرتاح 10 دقائق."], ["Verser une petite louche dans une poêle légèrement huilée, à feu moyen.", "اسكب مغرفة صغيرة في مقلاة مدهونة قليلا على نار متوسطة."], ["Retourner quand des bulles apparaissent, puis cuire l’autre côté 1 à 2 minutes.", "اقلب البان كيك عندما تظهر الفقاعات، ثم اطهِ الجهة الأخرى من دقيقة إلى دقيقتين."]]},
{id:"gaufres",cat:"crepes",fr:"Gaufres",ar:"غوفر",ing:`heap:flour|250 g|farine|250 غ|دقيق
egg:1|1 œuf||بيضة|
heap:sugar|30 g|sucre|30 غ|سكر
bag:yeast|1 sachet|levure de boulanger|كيس|خميرة الخبز
butter|100 g|beurre fondu|100 غ|زبدة ذائبة
glass:milk|200 ml|lait|200 ملل|حليب
pearl|Sucre à chouquettes||سكر خشن للشوكيت|`,
etapes:[["Délayer la levure dans le lait tiède et attendre 10 minutes.", "ذوّب الخميرة في الحليب الدافئ وانتظر 10 دقائق."], ["Mélanger la farine, le sucre et l’œuf, puis ajouter le lait et le beurre fondu tiède.", "اخلط الدقيق والسكر والبيضة، ثم أضف الحليب والزبدة الذائبة الفاترة."], ["Couvrir et laisser lever environ 1 heure.", "غطِّ العجين واتركه يختمر حوالي ساعة."], ["Ajouter le sucre à chouquettes juste avant la cuisson.", "أضف السكر الخشن قبل الطهي مباشرة."], ["Cuire dans un gaufrier chaud et graissé, 3 à 5 minutes, jusqu’à ce que les gaufres soient dorées.", "اطهِ الغوفر في آلة ساخنة ومدهونة من 3 إلى 5 دقائق حتى يتحمر."]]},
{id:"beignets",cat:"crepes",fr:"Beignets",ar:"لبيني",ing:`heap:flour|200 g|farine|200 غ|دقيق
pinch|1 c. à café|sel|ملعقة صغيرة|ملح
butter|1 c. à café|beurre|ملعقة صغيرة|الزبدة
spoon:yeast|10 g|levure de boulanger|10 غ|خميرة الخبز
glass:milk|150 à 160 ml|lait|بين 150 و160 ملل|الحليب
spoon:sugar|1 c. à soupe|sucre à grains fins|م. ك|سكر ناعم الحبيبات
spoon:vin|Quelques gouttes|vinaigre|قطرات|الخل`,
voir:["Le titre écrit est « لبيني ». Je l’ai compris comme « les beignets ».","العنوان المكتوب هو « لبيني »، وفهمته على أنه « البيني »."],
etapes:[["Délayer la levure dans le lait tiède avec le sucre et attendre 10 minutes.", "ذوّب الخميرة في الحليب الدافئ مع السكر وانتظر 10 دقائق."], ["Ajouter la farine, le sel, le beurre et les gouttes de vinaigre. Pétrir jusqu’à une pâte souple.", "أضف الدقيق والملح والزبدة وقطرات الخل. اعجن حتى تصبح العجينة طرية."], ["Couvrir et laisser lever environ 1 heure. Étaler sur 1 cm, découper des ronds, puis laisser lever encore 20 minutes.", "غطّها واتركها تختمر حوالي ساعة. ابسطها بسمك 1 سم وقطّعها دوائر، ثم اتركها تختمر 20 دقيقة أخرى."], ["Frire en petites quantités dans une huile à 170 °C environ, 1 à 2 minutes par côté.", "اقلها بكميات صغيرة في زيت حرارته حوالي 170 درجة، من دقيقة إلى دقيقتين لكل جهة."], ["Égoutter sur du papier absorbant et saupoudrer de sucre.", "ضعها على ورق ماص ورشّها بالسكر."]]},
{id:"sfenj",cat:"crepes",fr:"Sfenj",ar:"اسفنج",ing:`glass:flour:4|4 à 4 verres ½|farine, selon le mélange|4 كؤوس أو 4 ونصف|دقيق (على حسب الخليط)
glass:water:2|2 verres|eau tiède|2 كؤوس|ماء دافئ
spoon:yeast|1 c. à café|levure instantanée|ملعقة صغيرة|خميرة فورية
spoon:sugar|1 c. à café|sucre|ملعقة صغيرة|سكر
pinch|1 c. à café|sel|ملعقة صغيرة|ملح`,
etapes:[["Mélanger la farine, la levure, le sucre et le sel, puis ajouter l’eau tiède petit à petit.", "اخلط الدقيق والخميرة والسكر والملح، ثم أضف الماء الدافئ شيئا فشيئا."], ["Travailler la pâte environ 10 minutes. Elle doit rester molle, collante et élastique.", "اعجن العجينة حوالي 10 دقائق. يجب أن تبقى رخوة ولاصقة ومطاطية."], ["Couvrir et laisser lever 1 à 2 heures, jusqu’à ce qu’elle double de volume.", "غطّها واتركها تختمر من ساعة إلى ساعتين حتى يتضاعف حجمها."], ["Avec les mains mouillées, prendre une boule, percer le centre et l’étirer en anneau.", "بيدين مبللتين، خذ كرة من العجين، اثقب وسطها ومدّدها على شكل حلقة."], ["Frire dans une huile chaude, à 180 °C environ, en retournant, jusqu’à ce que le sfenj soit doré. Égoutter.", "اقلِ الاسفنج في زيت ساخن حوالي 180 درجة مع تقليبه حتى يتحمر، ثم صفّه من الزيت."]]},
{id:"donuts",cat:"crepes",fr:"Donuts",ar:"دونات",ing:`heap:flour|250 g|farine|250 غ|الدقيق
heap:sugar|25 g|sucre|25 غ|السكر
pinch|3 g|sel|3 غ|الملح
spoon:starch|1 c. à café|« sel », écrit une 2e fois|ملعقة صغيرة|« الملح » مكتوب مرة ثانية
bag:van|Sucre vanillé||سكر فانيلا|
egg:1|1 œuf||بيضة واحدة|
glass:milk|140 g|lait tiède|140 غ|الحليب الدافئ
butter|25 g|beurre à température ambiante|25 غ|الزبدة بحرارة الغرفة`,
voir:["Le sel est écrit deux fois (3 g, puis 1 c. à café) et la levure manque. La seconde ligne est sans doute la levure.","الملح مكتوب مرتين (3 غ ثم ملعقة صغيرة) والخميرة غير مذكورة. الأرجح أن السطر الثاني هو الخميرة."],
etapes:[["Mélanger la farine, le sucre, le sucre vanillé et les 3 g de sel. Ajouter la cuillère à café à confirmer : sans levure, la pâte ne lèvera pas.", "اخلط الدقيق والسكر وسكر الفانيلا و3 غ من الملح. أضف الملعقة الصغيرة بعد التأكد منها: بدون خميرة لن تختمر العجينة."], ["Ajouter l’œuf et le lait tiède, puis le beurre. Pétrir environ 10 minutes.", "أضف البيضة والحليب الدافئ، ثم الزبدة. اعجن حوالي 10 دقائق."], ["Couvrir et laisser lever environ 1 heure. Étaler sur 1 cm et découper des anneaux.", "غطِّ العجينة واتركها تختمر حوالي ساعة. ابسطها بسمك 1 سم وقطّعها على شكل حلقات."], ["Laisser lever encore 30 minutes.", "اتركها تختمر 30 دقيقة أخرى."], ["Frire dans une huile à 170 °C environ, 1 à 2 minutes par côté. Égoutter, laisser refroidir, puis décorer.", "اقلها في زيت حرارته حوالي 170 درجة، من دقيقة إلى دقيقتين لكل جهة. صفّها، اتركها تبرد، ثم زيّنها."]]},
{id:"msemen",cat:"crepes",fr:"Msemen",ar:"مسمن",ing:`heap:fino|200 g|semoule très fine|200 غ|سميدة رقيقة جدا
heap:flour|400 g|farine|400 غ|طحين
glass:water:3|500 ml|eau chaude|500 ملل|الماء ساخن
pinch|Sel||ملح|`,
etapes:[["Mélanger la farine, la semoule et le sel. Ajouter l’eau petit à petit et pétrir 10 à 15 minutes, jusqu’à une pâte souple et lisse.", "اخلط الطحين والسميدة والملح. أضف الماء شيئا فشيئا واعجن من 10 إلى 15 دقيقة حتى تصبح العجينة طرية وملساء."], ["Former des boules, les huiler et les laisser reposer 20 minutes.", "شكّل كريات، ادهنها بالزيت واتركها ترتاح 20 دقيقة."], ["Avec les mains huilées, étaler chaque boule très finement.", "بيدين مدهونتين بالزيت، ابسط كل كرة حتى تصبح رقيقة جدا."], ["Parsemer d’un peu de beurre et de semoule, puis plier en carré.", "ضع قليلا من الزبدة والسميدة، ثم اطوها على شكل مربع."], ["Aplatir légèrement et cuire à la poêle à feu moyen, en retournant plusieurs fois, jusqu’à ce que les deux faces soient dorées.", "ابسط المربع قليلا واطهه في المقلاة على نار متوسطة مع تقليبه عدة مرات حتى تتحمر الجهتان."]]},
{id:"pains-raisins",cat:"viennoiseries",fr:"Pains aux raisins",ar:"شنيك",ing:`egg:1|1 œuf||بيضة واحدة|
heap:flour|500 g|farine|500 غ|الدقيق
glass:milk|220 ml|lait|220 ملل|الحليب
heap:sugar|70 g|sucre|70 غ|السكر
glass:oil|70 ml|huile|70 ملل|الزيت
bag:yeast|25 g|levure instantanée|25 غ|خميرة فورية
butter|25 g|beurre à température ambiante|25 غ|زبدة بحرارة المطبخ
bag:van|Vanille||فاني|
##Crème pâtissière|الكريمة الباتيسيري
egg:1|1 œuf|facultatif|بيضة|اختيارية
spoon:sugar|2 cuillères|sucre|2 ملاعق|سكر
lemon|Zeste de citron||قشرة حامضة|
bag:van|1 sachet|vanille|كيس|فانيلا
glass:milk:2|1 verre ½ (300 ml)|lait|كأس ونصف (300 ملل)|حليب
spoon:custard|2 c. à soupe|préparation pour crème pâtissière|2 ملاعق كبيرة|مستحضر كريم باتيسيير
butter|1 c. à soupe|beurre|ملعقة كبيرة|زبدة`,
voir:["La page n’indique pas la quantité de raisins. À confirmer aussi : 25 g de levure instantanée, c’est beaucoup pour 500 g de farine.","الورقة لا تذكر كمية الزبيب. يجب التأكد أيضا من 25 غ خميرة فورية، فهي كثيرة على 500 غ دقيق."],
etapes:[["Mélanger la farine, le sucre, la levure et la vanille. Ajouter l’œuf, le lait tiède et l’huile, puis le beurre. Pétrir 10 minutes.", "اخلط الدقيق والسكر والخميرة والفاني. أضف البيضة والحليب الدافئ والزيت، ثم الزبدة. اعجن 10 دقائق."], ["Couvrir et laisser lever environ 1 heure.", "غطِّ العجينة واتركها تختمر حوالي ساعة."], ["Pour la crème, fouetter l’œuf, le sucre et la préparation avec un peu de lait froid. Ajouter le reste du lait chaud avec le zeste et la vanille, faire épaissir à feu doux, puis ajouter le beurre. Laisser refroidir.", "للكريمة، اخفق البيضة والسكر والمستحضر مع قليل من الحليب البارد. أضف باقي الحليب ساخنا مع القشرة والفانيلا، حرّك على نار هادئة حتى تتكثف، ثم أضف الزبدة. اتركها تبرد."], ["Étaler la pâte en rectangle, la couvrir de crème et de raisins, rouler, puis couper en tranches.", "ابسط العجينة على شكل مستطيل، غطّها بالكريمة والزبيب، لفّها ثم قطّعها شرائح."], ["Laisser lever 30 minutes, puis cuire 15 à 20 minutes à 180 °C.", "اتركها تختمر 30 دقيقة، ثم اطهها من 15 إلى 20 دقيقة على 180 درجة."]]},
{id:"brioche-lait",cat:"viennoiseries",fr:"Brioche",ar:"البريوش",ing:`heap:flour|500 g|farine|500 غ|الدقيق
glass:milk|200 ml|lait|200 ملل|الحليب
egg:2|2 œufs||2 بيضات|
spoon:yeast|1 c. à soupe|levure instantanée|ملعقة كبيرة|الخميرة الفورية
jar:honey|1 cuillère|miel, avec la levure|ملعقة|العسل مع الخميرة
heap:sugar|60 g|sucre|60 غ|السكر
butter|75 g|beurre|75 غ|الزبدة
pinch|1 pincée|sel|قبصة|الملح`,
lu:[["Mélanger la levure avec une cuillère de miel et attendre qu’elle réagisse.","تخلط الخميرة مع ملعقة من العسل حتى تتفاعل."],["Laisser lever 1 h 30 à température modérée.","تختمر ساعة ونصف (حرارة معتدلة)."],["Laisser lever encore 1 h 30 au réfrigérateur.","وتختمر مرة أخرى ساعة ونصف في الثلاجة."],["Cuire à 180 degrés.","الطهي 180 درجة."]],
voir:["La page n’indique pas la durée de cuisson. Pour le beurre, elle dit « 75 » sans unité.","الورقة لا تذكر مدة الطهي. وكُتب « 75 » للزبدة دون وحدة."],
etapes:[["Mélanger la farine, le sucre et le sel. Ajouter la levure au miel, les œufs et le lait tiède.", "اخلط الدقيق والسكر والملح. أضف الخميرة مع العسل والبيض والحليب الدافئ."], ["Pétrir, ajouter le beurre mou en morceaux, puis pétrir encore 10 minutes.", "اعجن، أضف الزبدة الطرية مقطعة، ثم اعجن 10 دقائق أخرى."], ["Suivre les deux levées indiquées sur la page.", "اتبع مرحلتي التخمير كما في الورقة."], ["Façonner la brioche, la laisser gonfler environ 45 minutes hors du réfrigérateur et la dorer à l’œuf ou au lait.", "شكّل البريوش، اتركه ينتفخ حوالي 45 دقيقة خارج الثلاجة وادهنه بالبيض أو الحليب."], ["Cuire à 180 °C, environ 25 à 30 minutes, jusqu’à ce qu’elle soit bien dorée.", "اطهه على 180 درجة حوالي 25 إلى 30 دقيقة حتى يتحمر جيدا."]]},
{id:"brioche",cat:"viennoiseries",fr:"Brioche nid d’abeille",ar:"بريوش الشهدة",ing:`heap:flour|400 g|farine|400 غ|دقيق
egg:2|1 œuf + 1 blanc||بيضة وبياض بيضة|
butter|50 g|beurre mou|50 غ|زبدة
heap:sugar|50 g|sucre|50 غ|سكر
bag:yeast|8 g|levure de boulanger|8 غ|خميرة الخبز
bag:van|1 sachet|sucre vanillé|1|فانيليا
glass:milk|170 g|lait tiède|170 غ|حليب دافئ`,
voir:["La page dit « farine type » sans donner le numéro.","كُتب « farine type » دون ذكر الرقم."],
etapes:[["Mélanger la farine, le sucre, le sucre vanillé et la levure. Ajouter l’œuf, le blanc et le lait tiède.", "اخلط الدقيق والسكر والفانيليا والخميرة. أضف البيضة وبياض البيضة والحليب الدافئ."], ["Pétrir, ajouter le beurre mou, puis pétrir encore 10 minutes.", "اعجن، أضف الزبدة الطرية، ثم اعجن 10 دقائق أخرى."], ["Couvrir et laisser lever environ 1 h 30, jusqu’à ce que la pâte double de volume.", "غطِّ العجينة واتركها تختمر حوالي ساعة ونصف حتى يتضاعف حجمها."], ["Former de petites boules, les ranger côte à côte dans un moule rond graissé et laisser lever 45 minutes.", "شكّل كريات صغيرة، صفّها جنبا إلى جنب في قالب دائري مدهون واتركها تختمر 45 دقيقة."], ["Dorer au lait ou à l’œuf et cuire 20 à 25 minutes à 180 °C.", "ادهنها بالحليب أو البيض واطهها من 20 إلى 25 دقيقة على 180 درجة."]]},
{id:"galette",cat:"viennoiseries",fr:"Galette aux amandes",ar:"گاليط",ing:`heap:almond|125 g|poudre d’amandes|125 غ|بودرة اللوز
heap:sugar|125 g|sucre en grains|125 غ|سكر حبيبات
butter|125 g|beurre|125 غ|زبدة
egg:2|2 œufs||2 بيضات|
pastry|Pâte feuilletée||العجين المورق|
yolk:1|1 jaune d’œuf|pour dorer|أصفر بيضة|للدهن`,
etapes:[["Mélanger le beurre mou et le sucre, puis ajouter les œufs un par un et la poudre d’amandes.", "اخلط الزبدة الطرية والسكر، ثم أضف البيض واحدة تلو الأخرى وبودرة اللوز."], ["Étaler la crème sur un disque de pâte feuilletée, en laissant 2 cm libres au bord.", "ابسط الكريمة على دائرة من العجين المورق مع ترك 2 سم فارغة على الحافة."], ["Mouiller le bord, couvrir d’un second disque et bien souder.", "بلّل الحافة، غطّها بدائرة ثانية وألصقها جيدا."], ["Dorer au jaune d’œuf, tracer des motifs sans percer la pâte, puis laisser 30 minutes au froid.", "ادهنها بأصفر البيض، ارسم خطوطا دون ثقب العجين، ثم ضعها 30 دقيقة في البرد."], ["Faire un petit trou au centre et cuire 30 à 35 minutes à 180 °C.", "اثقب ثقبا صغيرا في الوسط واطهها من 30 إلى 35 دقيقة على 180 درجة."]]},
{id:"chaussons",cat:"viennoiseries",fr:"Feuilletés aux pommes",ar:"مورقات بالتفاح",ing:`pastry|Pâte feuilletée||العجين المورق|
apple|2 pommes|taille moyenne, épluchées|تفاحتان|متوسطتان مقشرتان
heap:sugar|60 g|sucre|60 غ|سكر
spoon:sugar|1 c. à café|sucre vanillé|ملعقة صغيرة|سكر فانيلا
spoon:cinnamon|1 c. à café|cannelle|ملعقة صغيرة|قرفة
lemon|2 c. à café|jus de citron|ملعقتان صغيرتان|عصير حامض
pinch|1 pincée|sel|قبصة|ملح
butter|30 g|beurre|30 غ|زبدة
spoon:starch|1 c. à café|fécule de maïs|ملعقة صغيرة|نشا الذرة
spoon:water|1 c. à soupe|eau|ملعقة كبيرة|ماء
egg:1|Blanc d’œuf||بياض البيض|
spoon:cinnamon|Sucre et cannelle||سكر وقرفة|`,
lu:[["À la fin, ajouter la fécule de maïs mélangée avec l’eau.","في النهاية يضاف نشا الذرة مخلوطا بالماء."],["Le blanc d’œuf sert à coller les bords et à dorer, avec le sucre et la cannelle.","بياض البيض للصق الأطراف وللدهن، مع السكر والقرفة."]],
etapes:[["Couper les pommes en petits dés. Les cuire à feu doux avec le beurre, le sucre, le sucre vanillé, la cannelle, le citron et le sel, environ 10 minutes.", "قطّع التفاح مكعبات صغيرة. اطهه على نار هادئة مع الزبدة والسكر وسكر الفانيلا والقرفة والحامض والملح حوالي 10 دقائق."], ["Ajouter la fécule délayée comme indiqué sur la page, faire épaissir 1 minute, puis laisser refroidir.", "أضف النشا المخلوط بالماء كما في الورقة، حرّك دقيقة حتى يتكثف، ثم اتركه يبرد."], ["Découper des ronds de pâte, les garnir, coller les bords au blanc d’œuf et bien fermer.", "قطّع دوائر من العجين، احشها، ألصق الأطراف ببياض البيض وأغلقها جيدا."], ["Badigeonner de blanc d’œuf, saupoudrer de sucre et de cannelle, puis percer un petit trou.", "ادهنها ببياض البيض، رشّها بالسكر والقرفة، ثم اثقبها ثقبا صغيرا."], ["Cuire 20 à 25 minutes à 190 °C, jusqu’à ce qu’ils soient bien dorés.", "اطهها من 20 إلى 25 دقيقة على 190 درجة حتى تتحمر جيدا."]]},
{id:"chouquettes",cat:"viennoiseries",fr:"Chouquettes",ar:"شوكيت",pour:["Pour 40 à 50 chouquettes environ","حوالي 40 إلى 50 حبة"],ing:`glass:milk|125 g|lait|125 غ|حليب
glass:water|125 g|eau|125 غ|ماء
butter|100 g|beurre|100 غ|زبدة
heap:flour|150 g|farine|150 غ|دقيق
egg:4|4 œufs||4 بيضات|
heap:sugar|30 g|sucre en poudre|30 غ|سكر
pinch|½ c. à café|sel|نصف ملعقة صغيرة|ملح`,
etapes:[["Porter à ébullition le lait, l’eau, le beurre, le sucre et le sel.", "اغلِ الحليب والماء والزبدة والسكر والملح."], ["Hors du feu, verser la farine d’un coup et mélanger. Remettre sur feu doux 1 à 2 minutes pour dessécher la pâte.", "بعيدا عن النار، أضف الدقيق دفعة واحدة واخلط. أعد العجينة إلى نار هادئة من دقيقة إلى دقيقتين حتى تجف."], ["Laisser tiédir, puis ajouter les œufs un par un, jusqu’à une pâte lisse et brillante.", "اتركها تفتر، ثم أضف البيض واحدة تلو الأخرى حتى تصبح العجينة ملساء ولامعة."], ["Former de petits tas sur du papier cuisson et les parsemer de sucre en grains (non noté sur la page).", "ضع كتلا صغيرة على ورق الطهي ورشّها بالسكر الخشن (غير مذكور في الورقة)."], ["Cuire 25 à 30 minutes à 180 °C, sans ouvrir le four pendant les 20 premières minutes.", "اطهها من 25 إلى 30 دقيقة على 180 درجة، دون فتح الفرن خلال أول 20 دقيقة."]]},
{id:"tiramisu",cat:"cremes",fr:"Tiramisu",ar:"التيراميسو",ing:`yog:cream|250 g|mascarpone|250 غ|جبنة المسكاربون
glass:cream:2|40 cl|crème liquide|40 سل|كريمة سائلة
heap:sugar|70 g|sucre fin|70 غ|سكر ناعم
bag:van|2 sachets|sucre vanillé|2|سكر فانيلا
boudoir|Biscuits boudoirs||بيسكويت بودواغ|`,
etapes:[["Fouetter la crème bien froide avec le sucre et le sucre vanillé, jusqu’à ce qu’elle soit ferme.", "اخفق الكريمة الباردة جدا مع السكر وسكر الفانيلا حتى تصبح متماسكة."], ["Détendre le mascarpone à la cuillère, puis l’incorporer doucement à la crème.", "ليّن المسكاربون بالملعقة، ثم أضفه برفق إلى الكريمة."], ["Tremper rapidement les boudoirs dans du café froid (non noté sur la page) et en couvrir le fond du plat.", "اغمس البسكويت بسرعة في قهوة باردة (غير مذكورة في الورقة) وغطِّ به قاع الطبق."], ["Étaler la moitié de la crème, puis refaire une couche de biscuits et une de crème.", "ابسط نصف الكريمة، ثم ضع طبقة أخرى من البسكويت وطبقة من الكريمة."], ["Laisser au moins 4 heures au réfrigérateur et saupoudrer de cacao avant de servir.", "اتركه 4 ساعات على الأقل في الثلاجة ورشّه بالكاكاو قبل التقديم."]]},
{id:"tiramisu-speculoos",cat:"cremes",fr:"Tiramisu spéculoos sans œufs",ar:"تيراميسو سبيكولوس بدون بيض",pour:["Pour 2 personnes","لشخصين"],
video:"https://www.tiktok.com/@ikrcook/video/7359611225967168800",auteur:"@ikrcook",captures:8,ing:`glass:cream|200 ml|crème liquide|200 ملل|كريمة سائلة
yog:cream|250 g|mascarpone|250 غ|جبنة المسكاربون
spoon:sugar|1 c. à soupe|sucre en poudre|ملعقة كبيرة|سكر
jar:speculoos|2 grosses cuillères + un peu pour les couches|pâte à tartiner spéculoos|ملعقتان كبيرتان + القليل للطبقات|كريمة سبيكولوس للدهن
speculoos|Biscuits spéculoos||بسكويت سبيكولوس|`,
voir:["La vidéo ne donne pas le nombre de biscuits.","الفيديو لا يذكر عدد البسكويت."],
lu:[["Verser la crème dans un saladier et la mettre 15 minutes au congélateur, avec les fouets.","ضع الكريمة السائلة في وعاء وأدخلها المجمد 15 دقيقة مع مضارب الخلاط."],["Pendant ce temps, écraser les spéculoos au rouleau dans un sac de congélation.","في هذه الأثناء، ضع البسكويت في كيس تجميد واسحقه بالمدلك."],["Mettre un petit peu de biscuits écrasés au fond de 2 verrines.","ضع القليل من البسكويت المسحوق في قاع كأسين."],["Ajouter à la crème le mascarpone, 2 grosses cuillères de pâte à tartiner et le sucre, puis fouetter à vitesse rapide.","أضف إلى الكريمة المسكاربون وملعقتين كبيرتين من كريمة سبيكولوس والسكر، ثم اخفق بسرعة عالية."],["Avec une poche à douille, mettre une bonne couche de crème, puis un peu de pâte à tartiner chauffée quelques secondes au micro-ondes.","بواسطة كيس الحلواني، ضع طبقة جيدة من الكريمة، ثم القليل من كريمة سبيكولوس بعد تسخينها بضع ثوان في الميكروويف."],["Remettre une couche de biscuits, de crème, de pâte à tartiner, puis encore de biscuits.","أعد طبقة من البسكويت ثم الكريمة ثم كريمة سبيكولوس ثم البسكويت."],["Finir par la crème, un zigzag de pâte à tartiner fondue et quelques miettes de biscuits.","اختم بالكريمة وخطوط متعرجة من كريمة سبيكولوس الذائبة والقليل من فتات البسكويت."],["Laisser au moins 2 heures au réfrigérateur.","اتركه ساعتين على الأقل في الثلاجة."]],
conseils:[["Choisir une crème entière, à 30 % de matière grasse au moins : une crème légère ne monte pas.","استعمل كريمة كاملة الدسم (30٪ على الأقل)، لأن الكريمة الخفيفة لا تتماسك."],["Arrêter de fouetter dès que la crème tient sur le fouet, sinon elle peut trancher.","أوقف الخفق بمجرد أن تتماسك الكريمة على المضرب، وإلا قد تنفصل."],["Compter environ 10 biscuits pour 2 verrines. C’est une estimation, à ajuster selon la taille des verres.","احسب حوالي 10 حبات بسكويت لكأسين. هذا تقدير، عدّله حسب حجم الكأس."]]},
{id:"creme-patissiere",cat:"cremes",fr:"Crème pâtissière",ar:"كريمة الباتيسري",ing:`glass:milk:3|500 ml|lait|500 ملل|الحليب
bag:van|Sucre vanillé||سكر فانيلا|
heap:starch|50 g|fécule (Maïzena)|50 غ|النشا (المايزنا)
heap:sugar|100 g|sucre|100 غ|السكر
yolk:4|4 jaunes d’œufs||4 صفار بيض|
butter|20 g|beurre|20 غ|الزبدة`,
etapes:[["Faire chauffer le lait avec le sucre vanillé.", "سخّن الحليب مع سكر الفانيلا."], ["Fouetter les jaunes avec le sucre, puis ajouter la fécule.", "اخفق صفار البيض مع السكر، ثم أضف النشا."], ["Verser un peu de lait chaud en fouettant, puis le reste. Remettre le tout dans la casserole.", "اسكب قليلا من الحليب الساخن مع الخفق، ثم الباقي. أعد الكل إلى القدر."], ["Cuire à feu moyen sans arrêter de fouetter. Dès l’ébullition, compter encore 1 minute.", "اطهِ الكريمة على نار متوسطة دون التوقف عن الخفق. عند الغليان، اتركها دقيقة أخرى."], ["Hors du feu, ajouter le beurre. Couvrir d’un film posé sur la crème et laisser refroidir.", "بعيدا عن النار، أضف الزبدة. غطِّ الكريمة بغلاف ملامس لسطحها واتركها تبرد."]]},
{id:"pizza",cat:"sale",fr:"Pâte à pizza",ar:"البيتزا",ing:`heap:flour|500 g|farine|500 غ|الدقيق
glass:water:2|300 g|eau tiède|300 غ|الماء الدافئ
spoon:yeast|1 c. à soupe|levure de boulanger|ملعقة كبيرة|خميرة الخبز
spoon:olive|4 c. à soupe|huile d’olive|4 ملاعق كبيرة|زيت الزيتون
spoon:sugar|1 c. à soupe|sucre|ملعقة كبيرة|السكر
pinch|1 c. à café|sel|ملعقة صغيرة|الملح`,
lu:[["La garniture est au choix.","الحشوة اختيارية."]],
etapes:[["Mélanger l’eau tiède, la levure et le sucre, puis attendre 10 minutes.", "اخلط الماء الدافئ والخميرة والسكر، وانتظر 10 دقائق."], ["Ajouter la farine, le sel et l’huile d’olive. Pétrir environ 10 minutes.", "أضف الدقيق والملح وزيت الزيتون. اعجن حوالي 10 دقائق."], ["Couvrir et laisser lever 1 heure à 1 h 30, jusqu’à ce que la pâte double de volume.", "غطِّ العجينة واتركها تختمر من ساعة إلى ساعة ونصف حتى يتضاعف حجمها."], ["Étaler la pâte et ajouter la garniture.", "ابسط العجينة وأضف الحشوة."], ["Cuire 12 à 15 minutes dans un four bien chaud, à 240 °C.", "اطهها من 12 إلى 15 دقيقة في فرن ساخن جدا على 240 درجة."]]},
{id:"rghaif",cat:"sale",fr:"Rghaif farcis à la kefta",ar:"رغايف معمرة بالكفتة",ing:`##La pâte|العجين
heap:flour|Farine||طحين|
glass:water|Eau||ماء|
pinch|Sel||ملح|
##La farce|التعمير
meat|Kefta||الكفتة|
onion|Oignon||البصل|
spoon:spice|Épices||التوابل|`,voir:["La page ne donne aucune quantité.","الورقة لا تذكر الكميات."],
etapes:[["Mélanger la farine et le sel, ajouter l’eau petit à petit et pétrir jusqu’à une pâte souple.", "اخلط الطحين والملح، أضف الماء شيئا فشيئا واعجن حتى تصبح العجينة طرية."], ["Former des boules, les huiler et les laisser reposer 20 minutes.", "شكّل كريات، ادهنها بالزيت واتركها ترتاح 20 دقيقة."], ["Cuire la kefta à la poêle avec l’oignon haché et les épices, puis laisser refroidir.", "اطهِ الكفتة في المقلاة مع البصل المفروم والتوابل، ثم اتركها تبرد."], ["Étaler chaque boule très finement, mettre la farce au centre et plier en carré.", "ابسط كل كرة حتى تصبح رقيقة جدا، ضع التعمير في الوسط واطوها على شكل مربع."], ["Cuire à la poêle à feu moyen, en retournant, jusqu’à ce que les deux faces soient dorées.", "اطهها في المقلاة على نار متوسطة مع التقليب حتى تتحمر الجهتان."]]},
{id:"khobza-viande",cat:"sale",fr:"Khobza à la viande",ar:"الخبزة باللحم",ing:`##La pâte|العجين
heap:flour|Farine||طحين|
glass:water|Eau||ماء|
pinch|Sel||ملح|
bag:yeast|Levure de boulanger||خميرة الخبز|
##La farce|التعمير
meat|Viande|au choix|اللحم|حسب الاختيار
onion|Oignon||البصل|
spoon:spice|Épices||التوابل|`,
lu:[["Laisser lever la pâte.","تختمر."],["Faire 2 grands rghaif et 4 petits, à superposer comme sur le dessin de la page.","2 رغايف كبيرة و4 رغايف صغيرة، توضع كما في رسم الورقة."]],voir:["La page ne donne aucune quantité.","الورقة لا تذكر الكميات."],
etapes:[["Mélanger la farine, le sel et la levure. Ajouter l’eau tiède petit à petit, pétrir, puis laisser lever environ 1 heure.", "اخلط الطحين والملح والخميرة. أضف الماء الدافئ شيئا فشيئا، اعجن، ثم اترك العجينة تختمر حوالي ساعة."], ["Cuire la viande avec l’oignon et les épices, puis laisser refroidir.", "اطهِ اللحم مع البصل والتوابل، ثم اتركه يبرد."], ["Étaler les 2 grands rghaif et les 4 petits, puis monter la khobza avec la farce en suivant le dessin de la page.", "ابسط 2 رغايف كبيرة و4 صغيرة، ثم ركّب الخبزة مع التعمير حسب رسم الورقة."], ["Bien fermer les bords et laisser reposer 20 minutes.", "أغلق الأطراف جيدا واتركها ترتاح 20 دقيقة."], ["Cuire environ 30 minutes à 200 °C, jusqu’à ce que la khobza soit bien dorée.", "اطهها حوالي 30 دقيقة على 200 درجة حتى تتحمر جيدا."]]},
{id:"khobza-thon",cat:"sale",fr:"Khobza au thon",ar:"الخبزة بالطون",ing:`heap:flour|Farine||طحين|
glass:milk|1 verre|lait|كأس|حليب
glass:oil|1 verre|huile|كأس|زيت
pinch|Sel||ملح|
bag:yeast|Levure de boulanger||خميرة الخبز|
tuna|Thon|pour la farce|الطون|للتعمير
yolk:1|Jaune d’œuf|pour dorer|صفار البيض|للدهن`,
lu:[["Laisser lever la pâte.","تختمر."],["Garnir de thon, puis badigeonner de jaune d’œuf. Le dessin de la page montre un dessus quadrillé.","نعمرها بالطون وندهنها بصفار البيض. رسم الورقة يبين سطحا مشبكا."]],voir:["La page n’indique pas la quantité de farine, de levure ni de thon.","الورقة لا تذكر كمية الطحين والخميرة والطون."],
etapes:[["Mélanger la farine, le sel et la levure. Ajouter le lait tiède et l’huile, puis pétrir jusqu’à une pâte souple.", "اخلط الطحين والملح والخميرة. أضف الحليب الدافئ والزيت، ثم اعجن حتى تصبح العجينة طرية."], ["Couvrir et laisser lever environ 1 heure, puis partager la pâte en deux.", "غطّها واتركها تختمر حوالي ساعة، ثم قسّم العجينة إلى جزأين."], ["Étaler une moitié, garnir de thon égoutté, couvrir de l’autre et bien fermer.", "ابسط الجزء الأول، ضع الطون المصفى، غطّه بالجزء الثاني وأغلق الأطراف جيدا."], ["Badigeonner de jaune d’œuf et quadriller le dessus au couteau, comme sur le dessin.", "ادهنها بصفار البيض وارسم مربعات على السطح بالسكين كما في الرسم."], ["Cuire 25 à 30 minutes à 180 °C.", "اطهها من 25 إلى 30 دقيقة على 180 درجة."]]}
];
