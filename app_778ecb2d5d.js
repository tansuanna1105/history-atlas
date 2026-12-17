"use strict";
const JS={"eras":[{"key":"zhanguo","name":"战国","from":-403,"to":-222,"tint":"#7c5338","snap":"s_zhanguo_b2","snapFrom":-296,"snapTo":-279},{"key":"qin","name":"秦","from":-221,"to":-203,"tint":"#7a6a4f","snap":"s_qin","snapFrom":-214,"snapTo":-210},{"key":"xihan","name":"西汉","from":-202,"to":24,"tint":"#b5452f","snap":"s_xihan_c","snapFrom":-60,"snapTo":7},{"key":"donghan","name":"东汉","from":25,"to":219,"tint":"#a4432c","snap":"s_donghan","snapFrom":91,"snapTo":106},{"key":"sanguo","name":"三国","from":220,"to":279,"tint":"#9e6a3a","snap":"s_sanguo","snapFrom":238,"snapTo":262},{"key":"xijin","name":"西晋","from":280,"to":316,"tint":"#a0683f","snap":"s_xijin_a","snapFrom":280,"snapTo":303},{"key":"dongjin","name":"东晋十六国","from":317,"to":419,"tint":"#4f8a78","snap":"s_dongjin_c","snapFrom":376,"snapTo":383},{"key":"nanbei","name":"南北朝","from":420,"to":580,"tint":"#6b5b95","snap":"s_nanbei_c","snapFrom":502,"snapTo":533},{"key":"sui","name":"隋","from":581,"to":617,"tint":"#8a6d3b","snap":"s_sui","snapFrom":589,"snapTo":608},{"key":"tang","name":"唐","from":618,"to":906,"tint":"#c6952b","snap":"s_tang_a4","snapFrom":668,"snapTo":669},{"key":"wudai","name":"五代十国","from":907,"to":959,"tint":"#a8763a","snap":"s_wudai_c","snapFrom":937,"snapTo":944},{"key":"beisong","name":"北宋","from":960,"to":1126,"tint":"#5f8a4e","snap":"s_beisong_b","snapFrom":1038,"snapTo":1071},{"key":"nansong","name":"南宋","from":1127,"to":1278,"tint":"#3f8f6a","snap":"s_nansong_a","snapFrom":1141,"snapTo":1205},{"key":"yuan","name":"元","from":1279,"to":1367,"tint":"#8a5a3a","snap":"s_yuan","snapFrom":1288,"snapTo":1334},{"key":"ming","name":"明","from":1368,"to":1643,"tint":"#b23a3a","snap":"s_ming_a","snapFrom":1407,"snapTo":1426},{"key":"qing","name":"清","from":1644,"to":1911,"tint":"#d4a017","snap":"s_qing_d","snapFrom":1759,"snapTo":1795},{"key":"roc","name":"中华民国","from":1912,"to":1948,"tint":"#9e2a2b","snap":"s_roc_a","snapFrom":1928,"snapTo":1930},{"key":"prc","name":"中华人民共和国","from":1949,"to":2027,"tint":"#c8322b","snap":"s_roc_d","snapFrom":1949,"snapTo":2026,"summary":"1949 年成立。改革开放以来经济高速发展，香港、澳门回归，成为世界第二大经济体。","modern":true}],"settlements":{"咸阳":{"lng":108.7,"lat":34.33,"modern":"西安·咸阳","remark":"秦都（前350孝公迁此）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"西安·咸阳","remark":"秦都（前350孝公迁此）"},{"k":"qin","from":-221,"to":-202,"modern":"西安·咸阳","remark":"秦都"},{"k":"roc","from":1912,"to":1948,"modern":"咸阳","remark":""}]},"商丘":{"lng":115.65,"lat":34.42,"modern":"商丘","remark":"宋国都城（前286齐湣王灭宋，魏得商丘）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"商丘","remark":"宋国都城（前286齐湣王灭宋，魏得商丘）"},{"k":"roc","from":1912,"to":1948,"modern":"商丘","remark":""}]},"洛阳":{"lng":112.45,"lat":34.62,"modern":"洛阳","remark":"东周王室都城","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"洛阳","remark":"东周王室都城"},{"k":"qin","from":-221,"to":-202,"modern":"洛阳","remark":"三川郡治"},{"k":"xihan","from":-202,"to":25,"modern":"洛阳","remark":"河南郡治，关东第一大都会"},{"k":"donghan","from":25,"to":220,"modern":"洛阳","remark":"东汉帝都（25–190），初平元年董卓焚洛西迁"},{"k":"sanguo","from":220,"to":280,"modern":"洛阳","remark":"曹魏及西晋都城"},{"k":"xijin","from":280,"to":316,"modern":"洛阳","remark":"西晋都城（280–311），311年永嘉之乱陷落"},{"k":"dongjin","from":317,"to":420,"modern":"洛阳","remark":"桓温、刘裕北伐收复故都"},{"k":"nanbei","from":420,"to":581,"modern":"洛阳","remark":"北魏都城（494—534）；龙门石窟"},{"k":"wudai","from":907,"to":960,"modern":"洛阳","remark":"后唐都城"},{"k":"roc","from":1912,"to":1948,"modern":"洛阳","remark":""}]},"邯郸":{"lng":114.49,"lat":36.61,"modern":"邯郸","remark":"赵国都城","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"邯郸","remark":"赵国都城"},{"k":"qin","from":-221,"to":-202,"modern":"邯郸","remark":"原赵国都城"},{"k":"roc","from":1912,"to":1948,"modern":"邯郸","remark":""}]},"大梁":{"lng":114.35,"lat":34.79,"modern":"开封","remark":"魏国都城（前364迁此）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"开封","remark":"魏国都城（前364迁此）"},{"k":"qin","from":-221,"to":-202,"modern":"开封","remark":"原魏国都城"}]},"新郑":{"lng":113.74,"lat":34.4,"modern":"新郑","remark":"韩国都城（前375灭郑迁此）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"新郑","remark":"韩国都城（前375灭郑迁此）"}]},"临淄":{"lng":118.35,"lat":36.82,"modern":"淄博","remark":"齐国都城 · 稷下学宫","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"淄博","remark":"齐国都城 · 稷下学宫"},{"k":"qin","from":-221,"to":-202,"modern":"淄博","remark":"原齐国都城"},{"k":"xihan","from":-202,"to":25,"modern":"淄博","remark":"齐国都城"},{"k":"donghan","from":25,"to":220,"modern":"淄博","remark":"青州治所"},{"k":"xijin","from":280,"to":316,"modern":"淄博","remark":"青州治所"}]},"郢都":{"lng":112.2,"lat":30.35,"modern":"荆州","remark":"楚国都城（前278白起拔郢）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"荆州","remark":"楚国都城（前278白起拔郢）"}]},"寿春":{"lng":116.78,"lat":32.58,"modern":"寿县","remark":"楚国后期都城（前241迁此）","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"寿县","remark":"楚国后期都城（前241迁此）"},{"k":"qin","from":-221,"to":-202,"modern":"淮南·寿县","remark":"九江郡治"},{"k":"xihan","from":-202,"to":25,"modern":"淮南·寿县","remark":"淮南国都，后为九江郡治"},{"k":"donghan","from":25,"to":220,"modern":"淮南·寿县","remark":"扬州重镇"},{"k":"xijin","from":280,"to":316,"modern":"淮南·寿县","remark":"扬州淮南重镇，伐吴东路大军会师出发地"}]},"蓟城":{"lng":116.32,"lat":39.9,"modern":"北京","remark":"燕国都城","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"北京","remark":"燕国都城"}]},"安邑":{"lng":110.95,"lat":35.12,"modern":"运城·夏县","remark":"魏国旧都","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"运城·夏县","remark":"魏国旧都"},{"k":"qin","from":-221,"to":-202,"modern":"运城·夏县","remark":"河东郡治"}]},"晋阳":{"lng":112.55,"lat":37.87,"modern":"太原","remark":"赵国初都 · 三家分晋重镇","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"太原","remark":"赵国初都 · 三家分晋重镇"},{"k":"qin","from":-221,"to":-202,"modern":"太原","remark":"太原郡治"},{"k":"xihan","from":-202,"to":25,"modern":"太原","remark":"并州刺史部"},{"k":"donghan","from":25,"to":220,"modern":"太原","remark":"并州治所"},{"k":"sanguo","from":220,"to":280,"modern":"太原","remark":"曹魏并州治所"},{"k":"xijin","from":280,"to":316,"modern":"太原","remark":"刘琨守晋阳"},{"k":"dongjin","from":317,"to":420,"modern":"太原","remark":"并州重镇"},{"k":"nanbei","from":420,"to":581,"modern":"太原","remark":"北齐别都与军事中枢"}]},"阳翟":{"lng":113.47,"lat":34.21,"modern":"禹州","remark":"韩国初都 · 后为颍川郡治","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"禹州","remark":"韩国初都 · 后为颍川郡治"},{"k":"qin","from":-221,"to":-202,"modern":"禹州","remark":"颍川郡治"}]},"成都":{"lng":104.07,"lat":30.57,"modern":"成都","remark":"古蜀国都 · 前316秦灭蜀置郡","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"成都","remark":"古蜀国都 · 前316秦灭蜀置郡"},{"k":"qin","from":-221,"to":-202,"modern":"成都","remark":"蜀郡治所"},{"k":"xihan","from":-202,"to":25,"modern":"成都","remark":"蜀郡治所，文翁石室兴学，“列备五都”之一"},{"k":"donghan","from":25,"to":220,"modern":"成都","remark":"益州及蜀郡治所，汉末刘焉、刘璋父子割据于此"},{"k":"sanguo","from":220,"to":280,"modern":"成都","remark":"蜀汉都城（221–263），263年魏灭蜀后为益州治所"},{"k":"xijin","from":280,"to":316,"modern":"成都","remark":"益州治所；永兴元年李雄克成都称王，306年称帝建立大成（成汉）"},{"k":"dongjin","from":317,"to":420,"modern":"成都","remark":"成汉（304–347）、谯蜀（405–413）都城，413年刘裕遣朱龄石收复"},{"k":"nanbei","from":420,"to":581,"modern":"成都","remark":"南朝益州重镇，553年西魏尉迟迥平蜀纳入北朝"},{"k":"sui","from":581,"to":618,"modern":"成都","remark":"蜀郡治所，隋文帝子蜀王杨秀镇守经营西南中枢"},{"k":"wudai","from":907,"to":960,"modern":"成都","remark":"前蜀、后蜀都城"},{"k":"beisong","from":960,"to":1127,"modern":"成都","remark":"世界最早纸币“交子”"},{"k":"nansong","from":1127,"to":1279,"modern":"成都","remark":"成都府路及四川制置司治所，统筹川陕抗金抗蒙军政中枢"},{"k":"yuan","from":1279,"to":1368,"modern":"成都","remark":"四川行省治所，元代西南军政与商贸都会"},{"k":"ming","from":1368,"to":1644,"modern":"成都","remark":"四川承宣布政使司治所，蜀王藩府驻地，西南首府"},{"k":"qing","from":1644,"to":1912,"modern":"成都","remark":"四川省会及四川总督、成都将军驻地，川藏交通大本营"},{"k":"roc","from":1912,"to":1948,"modern":"成都","remark":"四川省会"}]},"吴":{"lng":120.62,"lat":31.3,"modern":"苏州","remark":"越国都城 · 后为楚春申君封邑","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"苏州","remark":"越国都城 · 后为楚春申君封邑"},{"k":"xihan","from":-202,"to":25,"modern":"苏州","remark":"会稽郡治"},{"k":"donghan","from":25,"to":220,"modern":"苏州","remark":"吴郡治所"}]},"江州":{"lng":106.55,"lat":29.56,"modern":"重庆","remark":"巴国都城 · 秦巴郡治","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"重庆","remark":"巴国都城 · 秦巴郡治"},{"k":"qin","from":-221,"to":-202,"modern":"重庆","remark":"巴郡治所"}]},"邺城":{"lng":114.35,"lat":36.32,"modern":"邯郸·临漳","remark":"西门豹治邺 · 魏赵漳水重镇","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"邯郸·临漳","remark":"西门豹治邺 · 魏赵漳水重镇"},{"k":"sanguo","from":220,"to":280,"modern":"安阳","remark":"曹操霸府所在"}]},"南郑":{"lng":107.02,"lat":33.07,"modern":"汉中","remark":"秦、蜀、楚必争的汉中重镇","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"汉中","remark":"秦、蜀、楚必争的汉中重镇"},{"k":"qin","from":-221,"to":-202,"modern":"汉中","remark":"汉中郡治"},{"k":"xihan","from":-202,"to":25,"modern":"汉中","remark":"汉中郡治"},{"k":"donghan","from":25,"to":220,"modern":"汉中","remark":"汉中郡治"},{"k":"xijin","from":280,"to":316,"modern":"汉中","remark":"梁州治所"},{"k":"dongjin","from":317,"to":420,"modern":"汉中","remark":"梁州治所"},{"k":"nanbei","from":420,"to":581,"modern":"汉中","remark":"梁州治所"}]},"宛":{"lng":112.53,"lat":33.0,"modern":"南阳","remark":"楚宛邑 · 秦南阳郡治","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"南阳","remark":"楚宛邑 · 秦南阳郡治"},{"k":"qin","from":-221,"to":-202,"modern":"南阳","remark":"南阳郡治"},{"k":"xihan","from":-202,"to":25,"modern":"南阳","remark":"南阳郡治"},{"k":"donghan","from":25,"to":220,"modern":"南阳","remark":"光武帝起兵之地，南都"},{"k":"sanguo","from":220,"to":280,"modern":"南阳","remark":"曹魏南阳郡治及荆州军事重镇，诸葛亮《出师表》“宛、洛”所指"}]},"襄平":{"lng":123.17,"lat":41.27,"modern":"辽阳","remark":"燕辽东郡治 · 燕王喜终保于此","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"辽阳","remark":"燕辽东郡治 · 燕王喜终保于此"},{"k":"qin","from":-221,"to":-202,"modern":"辽阳","remark":"辽东郡治"},{"k":"sanguo","from":220,"to":280,"modern":"辽阳","remark":"司马懿平公孙渊"},{"k":"xijin","from":280,"to":316,"modern":"辽阳","remark":"平州及辽东国治所，东北边疆重镇"}]},"夷陵":{"lng":111.29,"lat":30.69,"modern":"宜昌","remark":"楚西境要塞，白起拔郢烧夷陵","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"宜昌","remark":"楚西境要塞，白起拔郢烧夷陵"},{"k":"qin","from":-221,"to":-202,"modern":"宜昌","remark":"南郡夷陵县"},{"k":"xihan","from":-202,"to":25,"modern":"宜昌","remark":"南郡夷陵，三峡出口"},{"k":"donghan","from":25,"to":220,"modern":"宜昌","remark":"荆州南郡夷陵"},{"k":"dongjin","from":317,"to":420,"modern":"宜昌","remark":"宜都郡夷陵"},{"k":"nanbei","from":420,"to":581,"modern":"宜昌","remark":"宜都郡治"}]},"蒲坂":{"lng":110.32,"lat":34.84,"modern":"运城·永济","remark":"魏国蒲坂，蒲津渡口","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"运城·永济","remark":"魏国蒲坂，蒲津渡口"},{"k":"qin","from":-221,"to":-202,"modern":"运城·永济","remark":"河东郡蒲坂县"},{"k":"xihan","from":-202,"to":25,"modern":"运城·永济","remark":"河东郡蒲坂，黄河蒲津关"},{"k":"donghan","from":25,"to":220,"modern":"运城·永济","remark":"河东蒲坂"},{"k":"xijin","from":280,"to":316,"modern":"运城·永济","remark":"河东蒲坂"},{"k":"dongjin","from":317,"to":420,"modern":"运城·永济","remark":"前秦、后秦蒲坂重镇"},{"k":"nanbei","from":420,"to":581,"modern":"运城·永济","remark":"北魏置泰州（秦州）治蒲坂"}]},"濮阳":{"lng":115.03,"lat":35.76,"modern":"濮阳","remark":"卫国都城帝丘","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"濮阳","remark":"卫国都城帝丘"},{"k":"qin","from":-221,"to":-202,"modern":"濮阳","remark":"东郡治濮阳"},{"k":"xihan","from":-202,"to":25,"modern":"濮阳","remark":"东郡治"},{"k":"donghan","from":25,"to":220,"modern":"濮阳","remark":"兴平元年曹操吕布濮阳之战"},{"k":"sanguo","from":220,"to":280,"modern":"濮阳","remark":"魏东郡濮阳"},{"k":"xijin","from":280,"to":316,"modern":"濮阳","remark":"濮阳国"},{"k":"dongjin","from":317,"to":420,"modern":"濮阳","remark":"濮阳郡"},{"k":"nanbei","from":420,"to":581,"modern":"濮阳","remark":"濮阳郡治"},{"k":"sui","from":581,"to":618,"modern":"濮阳","remark":"东郡濮阳"},{"k":"roc","from":1912,"to":1948,"modern":"濮阳","remark":""}]},"荥阳":{"lng":113.38,"lat":34.79,"modern":"郑州·荥阳","remark":"韩成皋荥阳重镇，鸿沟水运枢纽，前249入秦置三川郡","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"郑州·荥阳","remark":"韩成皋荥阳重镇，鸿沟水运枢纽，前249入秦置三川郡"},{"k":"qin","from":-221,"to":-202,"modern":"郑州·荥阳","remark":"敖仓所在，三川郡"},{"k":"xihan","from":-202,"to":25,"modern":"郑州·荥阳","remark":"楚汉荥阳、成皋对峙"},{"k":"donghan","from":25,"to":220,"modern":"郑州·荥阳","remark":"河南尹荥阳"},{"k":"sanguo","from":220,"to":280,"modern":"郑州·荥阳","remark":"魏荥阳郡"},{"k":"xijin","from":280,"to":316,"modern":"郑州·荥阳","remark":"荥阳郡治"},{"k":"nanbei","from":420,"to":581,"modern":"郑州·荥阳","remark":"荥阳郡治"}]},"穰":{"lng":112.09,"lat":32.69,"modern":"南阳·邓州","remark":"韩穰邑；秦穰侯魏冉封地","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"南阳·邓州","remark":"韩穰邑；秦穰侯魏冉封地"},{"k":"qin","from":-221,"to":-202,"modern":"南阳·邓州","remark":"南阳郡穰县"},{"k":"xihan","from":-202,"to":25,"modern":"南阳·邓州","remark":"南阳郡穰县"},{"k":"donghan","from":25,"to":220,"modern":"南阳·邓州","remark":"南阳穰县"},{"k":"sanguo","from":220,"to":280,"modern":"南阳·邓州","remark":"魏南阳穰县"},{"k":"xijin","from":280,"to":316,"modern":"南阳·邓州","remark":"南阳穰县"},{"k":"dongjin","from":317,"to":420,"modern":"南阳·邓州","remark":"南北争衡要地"},{"k":"nanbei","from":420,"to":581,"modern":"南阳·邓州","remark":"北魏荆州治穰"}]},"曲阜":{"lng":116.99,"lat":35.6,"modern":"济宁·曲阜","remark":"鲁国都城，孔子故里；前256年楚取曲阜迁鲁顷公于莒，前249年废为家人绝祀","capital":true,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"济宁·曲阜","remark":"鲁国都城，孔子故里；前256年楚取曲阜迁鲁顷公于莒，前249年废为家人绝祀"},{"k":"qin","from":-221,"to":-202,"modern":"济宁·曲阜","remark":"秦置薛郡辖鲁县（曲阜），孔子故里；楚汉之际项羽曾封鲁公"},{"k":"wudai","from":907,"to":960,"modern":"济宁·曲阜","remark":"广顺二年后周太祖郭威幸曲阜拜孔庙"},{"k":"beisong","from":960,"to":1127,"modern":"济宁·曲阜","remark":"大中祥符元年宋真宗幸曲阜谒孔庙，五年改仙源县"},{"k":"ming","from":1368,"to":1644,"modern":"济宁·曲阜","remark":"孔庙、孔府所在，衍圣公世袭驻地"},{"k":"qing","from":1644,"to":1912,"modern":"济宁·曲阜","remark":"康熙南巡幸曲阜孔庙行三跪九叩礼，御书“万世师表”"}]},"琅琊":{"lng":119.92,"lat":35.65,"modern":"青岛·黄岛","remark":"越王勾践北徙都此，筑琅琊台望东海","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"青岛·黄岛","remark":"越王勾践北徙都此，筑琅琊台望东海"},{"k":"qin","from":-221,"to":-202,"modern":"青岛·黄岛","remark":"琅琊郡治；秦始皇三巡琅琊筑台立石，遣徐福入海"},{"k":"xihan","from":-202,"to":25,"modern":"青岛·黄岛","remark":"西汉置琅琊郡；武帝东巡礼祠四时主，汉末樊崇赤眉军起于此"}]},"之罘":{"lng":120.76,"lat":37.8,"modern":"烟台","remark":"齐国胶东海隅重地，齐八神祠“阳主”祠于之罘山","capital":false,"eras":[{"k":"zhanguo","from":-403,"to":-221,"modern":"烟台","remark":"齐国胶东海隅重地，齐八神祠“阳主”祠于之罘山"},{"k":"qin","from":-221,"to":-202,"modern":"烟台","remark":"秦始皇三次东巡登临之罘山，立石颂秦德、射杀巨鱼处"}]},"蓟":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"原燕国都城","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"北京","remark":"原燕国都城"},{"k":"xihan","from":-202,"to":25,"modern":"北京","remark":"幽州刺史部"},{"k":"donghan","from":25,"to":220,"modern":"北京","remark":"幽州治所"},{"k":"sanguo","from":220,"to":280,"modern":"北京","remark":"曹魏幽州治所"},{"k":"xijin","from":280,"to":316,"modern":"北京","remark":"幽州治所"},{"k":"nanbei","from":420,"to":581,"modern":"北京","remark":"北朝幽州"}]},"番禺":{"lng":113.26,"lat":23.13,"modern":"广州","remark":"南海郡治所","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"广州","remark":"南海郡治所"},{"k":"xihan","from":-202,"to":25,"modern":"广州","remark":"前 111 年前为南越国都"},{"k":"donghan","from":25,"to":220,"modern":"广州","remark":"南海郡及交州刺史部治所，岭南海上贸易枢纽"},{"k":"sanguo","from":220,"to":280,"modern":"广州","remark":"孙吴交州及广州治所，通南海诸国海贸门户"},{"k":"xijin","from":280,"to":316,"modern":"广州","remark":"广州刺史部治所，岭南第一大港"},{"k":"dongjin","from":317,"to":420,"modern":"广州","remark":"广州治所"},{"k":"sui","from":581,"to":618,"modern":"广州","remark":"南海郡治，隋平陈后岭南钦服之海贸首府"}]},"会稽":{"lng":120.58,"lat":30.0,"modern":"绍兴","remark":"会稽郡","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"绍兴","remark":"会稽郡"},{"k":"nanbei","from":420,"to":581,"modern":"绍兴","remark":"东扬州治所"}]},"临湘":{"lng":112.94,"lat":28.23,"modern":"长沙","remark":"长沙郡治","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"长沙","remark":"长沙郡治"},{"k":"xihan","from":-202,"to":25,"modern":"长沙","remark":"长沙国都"},{"k":"donghan","from":25,"to":220,"modern":"长沙","remark":"长沙郡治"}]},"桂林":{"lng":110.29,"lat":25.27,"modern":"桂平·桂林","remark":"桂林郡","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"桂平·桂林","remark":"桂林郡"},{"k":"roc","from":1912,"to":1948,"modern":"桂林","remark":"抗战西南文化名城"}]},"乌程":{"lng":120.09,"lat":30.89,"modern":"湖州","remark":"会稽郡乌程县","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"湖州","remark":"会稽郡乌程县"},{"k":"xihan","from":-202,"to":25,"modern":"湖州","remark":"会稽郡乌程"},{"k":"donghan","from":25,"to":220,"modern":"湖州","remark":"吴郡乌程"},{"k":"sanguo","from":220,"to":280,"modern":"湖州","remark":"宝鼎元年置吴兴郡"}]},"巨鹿":{"lng":115.03,"lat":37.07,"modern":"邢台·平乡","remark":"巨鹿郡治；沙丘平台始皇崩于此","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"邢台·平乡","remark":"巨鹿郡治；沙丘平台始皇崩于此"},{"k":"xihan","from":-202,"to":25,"modern":"邢台·平乡","remark":"巨鹿郡治"},{"k":"donghan","from":25,"to":220,"modern":"邢台·平乡","remark":"黄巾张角巨鹿人，起事于此"}]},"上洛":{"lng":109.94,"lat":33.87,"modern":"商洛","remark":"武关道上洛县","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"商洛","remark":"武关道上洛县"},{"k":"xihan","from":-202,"to":25,"modern":"商洛","remark":"弘农郡上洛，商山四皓隐居"},{"k":"donghan","from":25,"to":220,"modern":"商洛","remark":"京兆上洛"},{"k":"xijin","from":280,"to":316,"modern":"商洛","remark":"泰始二年置上洛郡"},{"k":"dongjin","from":317,"to":420,"modern":"商洛","remark":"上洛郡"},{"k":"nanbei","from":420,"to":581,"modern":"商洛","remark":"北魏置洛州治上洛"}]},"东冶":{"lng":119.3,"lat":26.08,"modern":"福州","remark":"始皇置闽中郡治东冶","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"福州","remark":"始皇置闽中郡治东冶"},{"k":"xihan","from":-202,"to":25,"modern":"福州","remark":"闽越王无诸都东冶；武帝灭闽越置冶县"}]},"淮阴":{"lng":119.14,"lat":33.5,"modern":"淮安","remark":"秦置淮阴县，韩信故里","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"淮安","remark":"秦置淮阴县，韩信故里"},{"k":"xihan","from":-202,"to":25,"modern":"淮安","remark":"汉初韩信封淮阴侯，江淮水陆要冲"}]},"郴县":{"lng":113.01,"lat":25.77,"modern":"郴州","remark":"秦置郴县扼五岭骑田岭北口，项羽徙义帝于此","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"郴州","remark":"秦置郴县扼五岭骑田岭北口，项羽徙义帝于此"},{"k":"donghan","from":25,"to":220,"modern":"郴州","remark":"桂阳郡治郴县，造纸术发明者蔡伦故里"}]},"秣陵":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"秦始皇东巡改金陵邑为秣陵县，属鄣郡与会稽郡之江东津要","capital":false,"eras":[{"k":"qin","from":-221,"to":-202,"modern":"南京","remark":"秦始皇东巡改金陵邑为秣陵县，属鄣郡与会稽郡之江东津要"},{"k":"xihan","from":-202,"to":25,"modern":"南京","remark":"西汉属扬州刺史部丹阳郡，扼长江下游南岸津渡"},{"k":"donghan","from":25,"to":220,"modern":"南京","remark":"东汉末建安十六年（211年）孙权自京口徙治秣陵，翌年筑石头城改称建业"}]},"长安":{"lng":108.94,"lat":34.34,"modern":"西安","remark":"西汉都城","capital":true,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"西安","remark":"西汉都城"},{"k":"donghan","from":25,"to":220,"modern":"西安","remark":"西京重镇，献帝初平元年至兴平二年（190–195）西迁都此"},{"k":"sanguo","from":220,"to":280,"modern":"西安","remark":"曹魏关中都督驻地，抵御蜀汉北伐核心重镇"},{"k":"xijin","from":280,"to":316,"modern":"西安","remark":"关中及雍州治所重镇；永嘉之乱洛阳沦陷后，晋愍帝建兴元年至四年（313–316）建都于此"},{"k":"dongjin","from":317,"to":420,"modern":"西安","remark":"前赵（319–329）、前秦（351–385）、后秦（386–417）都城；417年刘裕北伐收复"},{"k":"nanbei","from":420,"to":581,"modern":"西安","remark":"西魏、北周都城"},{"k":"tang","from":618,"to":907,"modern":"西安","remark":"唐都，百万人口国际都会"},{"k":"wudai","from":907,"to":960,"modern":"西安","remark":"关中重镇"}]},"敦煌":{"lng":94.66,"lat":40.14,"modern":"敦煌","remark":"河西四郡之一，丝路咽喉","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"敦煌","remark":"河西四郡之一，丝路咽喉"},{"k":"donghan","from":25,"to":220,"modern":"敦煌","remark":"河西丝路咽喉，东汉西域经营后方基地"},{"k":"dongjin","from":317,"to":420,"modern":"敦煌","remark":"西凉初都；366年乐僔开凿莫高窟"},{"k":"nanbei","from":420,"to":581,"modern":"敦煌","remark":"莫高窟开凿"},{"k":"sui","from":581,"to":618,"modern":"敦煌","remark":"敦煌郡治，裴矩于河西掌西域通商互市咽喉"},{"k":"roc","from":1912,"to":1948,"modern":"敦煌","remark":""}]},"武威":{"lng":102.64,"lat":37.93,"modern":"武威","remark":"河西四郡","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"武威","remark":"河西四郡"},{"k":"donghan","from":25,"to":220,"modern":"武威","remark":"凉州重镇"},{"k":"roc","from":1912,"to":1948,"modern":"武威","remark":""}]},"疏勒":{"lng":75.99,"lat":39.47,"modern":"喀什","remark":"西域北道西端重镇，葱岭东门","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"喀什","remark":"西域北道西端重镇，葱岭东门"},{"k":"donghan","from":25,"to":220,"modern":"喀什","remark":"班超经营西域驻地"}]},"交趾":{"lng":105.85,"lat":21.03,"modern":"河内（越南）","remark":"元鼎六年平南越置交趾郡，岭南南疆中枢","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"河内（越南）","remark":"元鼎六年平南越置交趾郡，岭南南疆中枢"},{"k":"donghan","from":25,"to":220,"modern":"河内（越南）","remark":"马援南征交趾立铜柱"}]},"邺":{"lng":114.39,"lat":36.1,"modern":"安阳·临漳","remark":"冀州重镇","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"安阳·临漳","remark":"冀州重镇"},{"k":"donghan","from":25,"to":220,"modern":"安阳","remark":"冀州治所，建安九年曹操平河北定霸府，十八年封魏公都邺"},{"k":"xijin","from":280,"to":316,"modern":"安阳","remark":"冀州重镇，八王之乱成都王司马颖镇守之地"},{"k":"dongjin","from":317,"to":420,"modern":"安阳","remark":"后赵（335–350）、冉魏（350–352）、前燕（357–370）都城"},{"k":"nanbei","from":420,"to":581,"modern":"安阳","remark":"东魏、北齐都城"},{"k":"sui","from":581,"to":618,"modern":"安阳","remark":"魏郡治所"}]},"彭城":{"lng":117.18,"lat":34.26,"modern":"徐州","remark":"楚国都城","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"徐州","remark":"楚国都城"},{"k":"donghan","from":25,"to":220,"modern":"徐州","remark":"徐州治所"},{"k":"sanguo","from":220,"to":280,"modern":"徐州","remark":"曹魏徐州"},{"k":"xijin","from":280,"to":316,"modern":"徐州","remark":"徐州治所"},{"k":"nanbei","from":420,"to":581,"modern":"徐州","remark":"南北争夺咽喉"},{"k":"sui","from":581,"to":618,"modern":"徐州","remark":"彭城郡治"}]},"江陵":{"lng":112.24,"lat":30.33,"modern":"荆州","remark":"荆州南郡治","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"荆州","remark":"荆州南郡治"},{"k":"sanguo","from":220,"to":280,"modern":"荆州","remark":"荆州南郡治所，吕蒙白衣渡江夺城、陆逊火烧连营重镇"},{"k":"xijin","from":280,"to":316,"modern":"荆州","remark":"荆州重镇"},{"k":"dongjin","from":317,"to":420,"modern":"荆州","remark":"荆州刺史部治所，桓温、谢安经营“荆扬相持”之西府重镇"},{"k":"nanbei","from":420,"to":581,"modern":"荆州","remark":"554 年后为西魏附庸后梁都城"},{"k":"sui","from":581,"to":618,"modern":"荆州","remark":"西梁都城（587 年隋废西梁置荆州总管府）"},{"k":"tang","from":618,"to":907,"modern":"荆州","remark":"荆南节度使治所，唐代陪都南都"},{"k":"wudai","from":907,"to":960,"modern":"荆州","remark":"荆南（南平）都城"}]},"南昌":{"lng":115.89,"lat":28.68,"modern":"南昌","remark":"豫章郡治","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"南昌","remark":"豫章郡治"},{"k":"donghan","from":25,"to":220,"modern":"南昌","remark":"豫章郡治"},{"k":"roc","from":1912,"to":1948,"modern":"南昌","remark":"1927年南昌起义"}]},"滇池":{"lng":102.75,"lat":24.67,"modern":"昆明·晋宁","remark":"益州郡治","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"昆明·晋宁","remark":"益州郡治"},{"k":"xijin","from":280,"to":316,"modern":"昆明","remark":"宁州治所"}]},"张掖":{"lng":100.45,"lat":38.93,"modern":"张掖","remark":"河西四郡","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"张掖","remark":"河西四郡"},{"k":"sui","from":581,"to":618,"modern":"张掖","remark":"609年炀帝西巡万国博览会"},{"k":"roc","from":1912,"to":1948,"modern":"张掖","remark":""}]},"酒泉":{"lng":98.49,"lat":39.73,"modern":"酒泉","remark":"河西四郡","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"酒泉","remark":"河西四郡"},{"k":"roc","from":1912,"to":1948,"modern":"酒泉","remark":""}]},"临沅":{"lng":111.7,"lat":29.03,"modern":"常德","remark":"武陵郡治","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"常德","remark":"武陵郡治"},{"k":"donghan","from":25,"to":220,"modern":"常德","remark":"武陵郡治，五溪蛮门户"}]},"宛陵":{"lng":118.76,"lat":30.94,"modern":"宣城","remark":"丹阳郡治","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"宣城","remark":"丹阳郡治"},{"k":"donghan","from":25,"to":220,"modern":"宣城","remark":"丹阳郡治"},{"k":"sanguo","from":220,"to":280,"modern":"宣城","remark":"吴丹阳郡"},{"k":"xijin","from":280,"to":316,"modern":"宣城","remark":"太康二年置宣城郡"}]},"奉高":{"lng":117.12,"lat":36.19,"modern":"泰安","remark":"泰山郡治，汉武帝封禅驻跸","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"泰安","remark":"泰山郡治，汉武帝封禅驻跸"},{"k":"donghan","from":25,"to":220,"modern":"泰安","remark":"泰山郡治"},{"k":"sanguo","from":220,"to":280,"modern":"泰安","remark":"魏泰山郡"},{"k":"xijin","from":280,"to":316,"modern":"泰安","remark":"泰山郡治"},{"k":"nanbei","from":420,"to":581,"modern":"泰安","remark":"泰山郡治"}]},"楼兰":{"lng":89.84,"lat":40.52,"modern":"若羌","remark":"元凤四年傅介子刺楼兰王，更名鄯善","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"若羌","remark":"元凤四年傅介子刺楼兰王，更名鄯善"},{"k":"donghan","from":25,"to":220,"modern":"若羌","remark":"丝路南北道分岔，西域长史府驻此"},{"k":"sanguo","from":220,"to":280,"modern":"若羌","remark":"魏西域长史府"},{"k":"xijin","from":280,"to":316,"modern":"若羌","remark":"西域长史府驻海头"},{"k":"dongjin","from":317,"to":420,"modern":"若羌","remark":"前凉西域长史驻楼兰；五世纪后渐废"}]},"无锡":{"lng":120.3,"lat":31.57,"modern":"无锡","remark":"泰伯奔吴筑梅里，汉置无锡县","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"无锡","remark":"泰伯奔吴筑梅里，汉置无锡县"},{"k":"ming","from":1368,"to":1644,"modern":"无锡","remark":"顾宪成、高攀龙讲学东林书院，江南工商米市重镇"},{"k":"qing","from":1644,"to":1912,"modern":"无锡","remark":"江南四大米市之首，清末荣氏家族兴办近代面粉纺织工业"},{"k":"roc","from":1912,"to":1948,"modern":"无锡","remark":""}]},"阆中":{"lng":105.97,"lat":31.56,"modern":"南充·阆中","remark":"巴郡重镇，《太初历》创制者落下闳故里","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"南充·阆中","remark":"巴郡重镇，《太初历》创制者落下闳故里"},{"k":"sanguo","from":220,"to":280,"modern":"南充·阆中","remark":"张飞领巴西太守镇守阆中七年，保蜀汉北疆"}]},"武都":{"lng":104.92,"lat":33.4,"modern":"陇南","remark":"汉武帝置武都郡，扼秦陇入蜀咽喉","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"陇南","remark":"汉武帝置武都郡，扼秦陇入蜀咽喉"},{"k":"sanguo","from":220,"to":280,"modern":"陇南","remark":"建兴七年诸葛亮北伐遣陈式攻克武都、阴平二郡"}]},"合浦":{"lng":109.2,"lat":21.66,"modern":"北海·合浦","remark":"汉置合浦郡，海上丝绸之路始发港与南珠之乡","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"北海·合浦","remark":"汉置合浦郡，海上丝绸之路始发港与南珠之乡"},{"k":"donghan","from":25,"to":220,"modern":"北海·合浦","remark":"太守孟尝革除采珠弊政，“合浦珠还”典故地"}]},"龟兹":{"lng":82.96,"lat":41.72,"modern":"阿克苏·库车","remark":"西域北道大国，汉西域都护府常驻督护之地","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"阿克苏·库车","remark":"西域北道大国，汉西域都护府常驻督护之地"},{"k":"donghan","from":25,"to":220,"modern":"阿克苏·库车","remark":"西域长史府驻地附近"},{"k":"ming","from":1368,"to":1644,"modern":"阿克苏·库车","remark":"西域天山南麓重镇，与明廷屡通朝贡互市"}]},"于阗":{"lng":79.92,"lat":37.11,"modern":"和田","remark":"西域南道大国，盛产美玉","capital":false,"eras":[{"k":"xihan","from":-202,"to":25,"modern":"和田","remark":"西域南道大国，盛产美玉"},{"k":"donghan","from":25,"to":220,"modern":"和田","remark":"班超服于阗王广德，复通西域南道"},{"k":"tang","from":618,"to":907,"modern":"和田","remark":"唐置毗沙都督府，安西四镇之一"},{"k":"ming","from":1368,"to":1644,"modern":"和田","remark":"永乐年间屡遣使入贡美玉，复通西域贡道"}]},"许":{"lng":113.85,"lat":34.04,"modern":"许昌","remark":"建安元年至二十五年（196–220）曹操奉汉献帝都许","capital":true,"eras":[{"k":"donghan","from":25,"to":220,"modern":"许昌","remark":"建安元年至二十五年（196–220）曹操奉汉献帝都许"}]},"襄阳":{"lng":112.12,"lat":32.01,"modern":"襄阳","remark":"建安中荆州牧刘表移治于此，诸葛亮躬耕隆中","capital":false,"eras":[{"k":"donghan","from":25,"to":220,"modern":"襄阳","remark":"建安中荆州牧刘表移治于此，诸葛亮躬耕隆中"},{"k":"sanguo","from":220,"to":280,"modern":"襄阳","remark":"曹魏荆州刺史及南征大本营，与吴蜀隔汉水相望"},{"k":"xijin","from":280,"to":316,"modern":"襄阳","remark":"荆州都督驻地，羊祜、杜预先后镇守经营伐吴"},{"k":"dongjin","from":317,"to":420,"modern":"襄阳","remark":"东晋北伐重镇，379 年一度为前秦攻占"},{"k":"nanbei","from":420,"to":581,"modern":"襄阳","remark":"南朝雍州刺史部治所，萧衍自襄阳起兵建梁，后为西魏占据"},{"k":"sui","from":581,"to":618,"modern":"襄阳","remark":"襄阳郡治"},{"k":"nansong","from":1127,"to":1279,"modern":"襄阳","remark":"抗蒙六年之战"},{"k":"roc","from":1912,"to":1948,"modern":"襄阳","remark":""}]},"赤壁":{"lng":113.9,"lat":29.72,"modern":"赤壁","remark":"208 年赤壁之战","capital":false,"eras":[{"k":"donghan","from":25,"to":220,"modern":"赤壁","remark":"208 年赤壁之战"},{"k":"sanguo","from":220,"to":280,"modern":"赤壁","remark":"建安十三年孙刘联军火烧赤壁大破曹军古战场"},{"k":"roc","from":1912,"to":1948,"modern":"赤壁","remark":""}]},"山阴":{"lng":120.58,"lat":30.0,"modern":"绍兴","remark":"会稽郡治","capital":false,"eras":[{"k":"donghan","from":25,"to":220,"modern":"绍兴","remark":"会稽郡治"},{"k":"dongjin","from":317,"to":420,"modern":"绍兴","remark":"王羲之兰亭雅集之地"}]},"国内城":{"lng":126.19,"lat":41.12,"modern":"通化·集安","remark":"高句丽自卒本迁都国内城，筑丸都山城","capital":false,"eras":[{"k":"donghan","from":25,"to":220,"modern":"通化·集安","remark":"高句丽自卒本迁都国内城，筑丸都山城"},{"k":"dongjin","from":317,"to":420,"modern":"通化·集安","remark":"高句丽好太王扩土，长寿王立好太王碑于此"}]},"建业":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"黄龙元年（229）孙权自武昌迁都于此，孙吴帝都","capital":true,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"南京","remark":"黄龙元年（229）孙权自武昌迁都于此，孙吴帝都"}]},"许昌":{"lng":113.85,"lat":34.04,"modern":"许昌","remark":"曹魏五都之一，汉献帝建安故都","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"许昌","remark":"曹魏五都之一，汉献帝建安故都"},{"k":"roc","from":1912,"to":1948,"modern":"许昌","remark":""}]},"汉中":{"lng":107.02,"lat":33.07,"modern":"汉中","remark":"诸葛亮北伐基地","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"汉中","remark":"诸葛亮北伐基地"},{"k":"roc","from":1912,"to":1948,"modern":"汉中","remark":""}]},"合肥":{"lng":117.23,"lat":31.82,"modern":"合肥","remark":"魏吴反复争夺","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"合肥","remark":"魏吴反复争夺"},{"k":"roc","from":1912,"to":1948,"modern":"合肥","remark":""}]},"姑臧":{"lng":102.64,"lat":37.93,"modern":"武威","remark":"曹魏凉州治所","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"武威","remark":"曹魏凉州治所"},{"k":"xijin","from":280,"to":316,"modern":"武威","remark":"凉州刺史张轨保境安民，永嘉乱后为前凉都城"},{"k":"dongjin","from":317,"to":420,"modern":"武威","remark":"前凉（320–376）、后凉（386–403）、北凉（412–420...）都城"},{"k":"nanbei","from":420,"to":581,"modern":"武威","remark":"北凉都城，439 年北魏克姑臧统一北方"},{"k":"sui","from":581,"to":618,"modern":"武威","remark":"武威郡治"}]},"武昌":{"lng":114.89,"lat":30.39,"modern":"鄂州","remark":"孙权黄武元年（221–229）及孙皓甘露元年（265–266）定都于此，后为孙吴陪都","capital":true,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"鄂州","remark":"孙权黄武元年（221–229）及孙皓甘露元年（265–266）定都于此，后为孙吴陪都"},{"k":"ming","from":1368,"to":1644,"modern":"武汉","remark":"湖广承宣布政使司治所，楚王藩府驻地，九省通衢"},{"k":"qing","from":1644,"to":1912,"modern":"武汉","remark":"1911 年武昌起义"}]},"长沙":{"lng":112.94,"lat":28.23,"modern":"长沙","remark":"荆南重镇","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"长沙","remark":"荆南重镇"},{"k":"dongjin","from":317,"to":420,"modern":"长沙","remark":"湘州治所"},{"k":"nanbei","from":420,"to":581,"modern":"长沙","remark":"湘州治所"},{"k":"sui","from":581,"to":618,"modern":"长沙","remark":"长沙郡治"},{"k":"wudai","from":907,"to":960,"modern":"长沙","remark":"楚都城"},{"k":"roc","from":1912,"to":1948,"modern":"长沙","remark":"三次长沙会战"}]},"武陵":{"lng":111.7,"lat":29.03,"modern":"常德","remark":"吴荆州武陵郡","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"常德","remark":"吴荆州武陵郡"},{"k":"xijin","from":280,"to":316,"modern":"常德","remark":"武陵郡治"},{"k":"dongjin","from":317,"to":420,"modern":"常德","remark":"陶渊明《桃花源记》所称武陵"},{"k":"nanbei","from":420,"to":581,"modern":"常德","remark":"武陵郡治"}]},"零陵":{"lng":111.61,"lat":26.42,"modern":"永州","remark":"吴零陵郡","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"永州","remark":"吴零陵郡"},{"k":"xijin","from":280,"to":316,"modern":"永州","remark":"零陵郡治"},{"k":"dongjin","from":317,"to":420,"modern":"永州","remark":"湘州零陵郡"},{"k":"nanbei","from":420,"to":581,"modern":"永州","remark":"零陵郡治"}]},"西陵":{"lng":111.29,"lat":30.69,"modern":"宜昌","remark":"章武二年刘备败于夷陵猇亭；吴改名西陵","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"宜昌","remark":"章武二年刘备败于夷陵猇亭；吴改名西陵"},{"k":"xijin","from":280,"to":316,"modern":"宜昌","remark":"西陵督，长江上游锁钥"}]},"西平":{"lng":101.78,"lat":36.62,"modern":"西宁","remark":"魏凉州西平郡","capital":false,"eras":[{"k":"sanguo","from":220,"to":280,"modern":"西宁","remark":"魏凉州西平郡"},{"k":"xijin","from":280,"to":316,"modern":"西宁","remark":"凉州西平郡治西都"},{"k":"sui","from":581,"to":618,"modern":"西宁","remark":"炀帝西巡破吐谷浑，置西海、河源四郡"}]},"平阳":{"lng":111.52,"lat":36.08,"modern":"临汾","remark":"汉赵都城","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"临汾","remark":"汉赵都城"},{"k":"dongjin","from":317,"to":420,"modern":"临汾","remark":"汉赵都城（309–318），318年靳准之乱后刘曜迁都长安"}]},"豫章":{"lng":115.89,"lat":28.68,"modern":"南昌","remark":"江州治所","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"南昌","remark":"江州治所"},{"k":"sui","from":581,"to":618,"modern":"南昌","remark":"豫章郡治"}]},"巴陵":{"lng":113.13,"lat":29.36,"modern":"岳阳","remark":"太康元年置巴陵县，洞庭湖口","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"岳阳","remark":"太康元年置巴陵县，洞庭湖口"},{"k":"dongjin","from":317,"to":420,"modern":"岳阳","remark":"洞庭湖口，湘州北门"},{"k":"nanbei","from":420,"to":581,"modern":"岳阳","remark":"刘宋元嘉中置巴陵郡"}]},"吴兴":{"lng":120.09,"lat":30.89,"modern":"湖州","remark":"吴兴郡治","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"湖州","remark":"吴兴郡治"},{"k":"dongjin","from":317,"to":420,"modern":"湖州","remark":"吴兴郡治乌程"},{"k":"nanbei","from":420,"to":581,"modern":"湖州","remark":"吴兴郡治"}]},"高昌":{"lng":89.53,"lat":42.85,"modern":"吐鲁番","remark":"戊己校尉驻高昌壁","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"吐鲁番","remark":"戊己校尉驻高昌壁"},{"k":"dongjin","from":317,"to":420,"modern":"吐鲁番","remark":"前凉置高昌郡"},{"k":"nanbei","from":420,"to":581,"modern":"吐鲁番","remark":"麴氏高昌国都"},{"k":"wudai","from":907,"to":960,"modern":"吐鲁番","remark":"西州回鹘王都"},{"k":"nansong","from":1127,"to":1279,"modern":"吐鲁番","remark":"畏兀儿亦都护归附蒙古"}]},"晋安":{"lng":119.3,"lat":26.08,"modern":"福州","remark":"太康三年析建安郡置晋安郡","capital":false,"eras":[{"k":"xijin","from":280,"to":316,"modern":"福州","remark":"太康三年析建安郡置晋安郡"},{"k":"dongjin","from":317,"to":420,"modern":"福州","remark":"衣冠南渡八姓入闽，江州晋安郡"},{"k":"nanbei","from":420,"to":581,"modern":"福州","remark":"陈永定元年置闽州，治晋安"},{"k":"sui","from":581,"to":618,"modern":"福州","remark":"建安郡治"}]},"建康":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"东晋都城（317–420）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"南京","remark":"东晋都城（317–420）"},{"k":"nanbei","from":420,"to":581,"modern":"南京","remark":"南朝宋、齐、梁、陈都城"},{"k":"sui","from":581,"to":618,"modern":"南京","remark":"原陈都，隋平后降为县"},{"k":"nansong","from":1127,"to":1279,"modern":"南京","remark":"南宋留都建康府及江南东路治所，拱卫行在临安之长江锁钥"}]},"襄国":{"lng":114.5,"lat":37.07,"modern":"邢台","remark":"石勒后赵初都（319–335，335年迁邺）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"邢台","remark":"石勒后赵初都（319–335，335年迁邺）"}]},"盛乐":{"lng":111.82,"lat":40.38,"modern":"呼和浩特·和林格尔","remark":"代国（315–376）及北魏早期（386–398）都城","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"呼和浩特·和林格尔","remark":"代国（315–376）及北魏早期（386–398）都城"}]},"平城":{"lng":113.3,"lat":40.08,"modern":"大同","remark":"北魏都城（398年拓跋珪迁都于此）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"大同","remark":"北魏都城（398年拓跋珪迁都于此）"},{"k":"nanbei","from":420,"to":581,"modern":"大同","remark":"北魏494年前都城；云冈石窟"}]},"中山":{"lng":114.99,"lat":38.52,"modern":"定州","remark":"后燕都城（386–397，397年魏攻破后燕迁龙城）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"定州","remark":"后燕都城（386–397，397年魏攻破后燕迁龙城）"},{"k":"roc","from":1912,"to":1948,"modern":"中山","remark":""}]},"广固":{"lng":118.47,"lat":36.7,"modern":"潍坊·青州","remark":"南燕都城（399–410），410年刘裕北伐攻灭","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"潍坊·青州","remark":"南燕都城（399–410），410年刘裕北伐攻灭"}]},"统万城":{"lng":108.87,"lat":37.99,"modern":"榆林·靖边","remark":"赫连勃勃胡夏都城（413–427）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"榆林·靖边","remark":"赫连勃勃胡夏都城（413–427）"},{"k":"nanbei","from":420,"to":581,"modern":"榆林·靖边","remark":"胡夏都城，427 年为北魏攻克"}]},"枹罕":{"lng":103.21,"lat":35.6,"modern":"临夏","remark":"乞伏氏西秦都城","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"临夏","remark":"乞伏氏西秦都城"}]},"寿阳":{"lng":116.78,"lat":32.58,"modern":"淮南·寿县","remark":"383 年淝水之战（八公山）所在","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"淮南·寿县","remark":"383 年淝水之战（八公山）所在"},{"k":"nanbei","from":420,"to":581,"modern":"淮南·寿县","remark":"南朝豫州与北魏、梁陈反复争夺之淮南锁钥"}]},"棘城":{"lng":121.24,"lat":41.53,"modern":"锦州·义县","remark":"慕容部大棘城，337年慕容皝于此称燕王建前燕，342年迁都龙城","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"锦州·义县","remark":"慕容部大棘城，337年慕容皝于此称燕王建前燕，342年迁都龙城"}]},"龙城":{"lng":120.45,"lat":41.57,"modern":"朝阳","remark":"前燕（341–357）、后燕（397–407）、北燕（407–420...）都城","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"朝阳","remark":"前燕（341–357）、后燕（397–407）、北燕（407–420...）都城"},{"k":"nanbei","from":420,"to":581,"modern":"朝阳","remark":"北燕都城，436 年为北魏所灭"}]},"寻阳":{"lng":115.99,"lat":29.7,"modern":"九江","remark":"东晋江州治所，陶渊明故里","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"九江","remark":"东晋江州治所，陶渊明故里"},{"k":"nanbei","from":420,"to":581,"modern":"九江","remark":"江州治所"}]},"宣城":{"lng":118.76,"lat":30.94,"modern":"宣城","remark":"宣城郡治","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"宣城","remark":"宣城郡治"},{"k":"nanbei","from":420,"to":581,"modern":"宣城","remark":"谢朓守宣城，建高斋"},{"k":"roc","from":1912,"to":1948,"modern":"宣城","remark":""}]},"姑孰":{"lng":118.5,"lat":31.57,"modern":"马鞍山·当涂","remark":"桓温镇姑孰","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"马鞍山·当涂","remark":"桓温镇姑孰"},{"k":"nanbei","from":420,"to":581,"modern":"马鞍山·当涂","remark":"建康西南门户"}]},"庐陵":{"lng":114.99,"lat":27.11,"modern":"吉安","remark":"庐陵郡治石阳","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"吉安","remark":"庐陵郡治石阳"},{"k":"nanbei","from":420,"to":581,"modern":"吉安","remark":"庐陵郡治"}]},"义安":{"lng":116.62,"lat":23.66,"modern":"潮州","remark":"义熙九年置义安郡","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"潮州","remark":"义熙九年置义安郡"},{"k":"nanbei","from":420,"to":581,"modern":"潮州","remark":"义安郡治海阳"}]},"乐都":{"lng":102.4,"lat":36.48,"modern":"海东·乐都","remark":"秃发乌孤建南凉，定都乐都、西平（397–414）","capital":true,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"海东·乐都","remark":"秃发乌孤建南凉，定都乐都、西平（397–414）"}]},"永嘉":{"lng":120.66,"lat":28.01,"modern":"温州","remark":"晋明帝太宁元年置永嘉郡，筑温州古城","capital":false,"eras":[{"k":"dongjin","from":317,"to":420,"modern":"温州","remark":"晋明帝太宁元年置永嘉郡，筑温州古城"},{"k":"nanbei","from":420,"to":581,"modern":"温州","remark":"谢灵运任永嘉太守游历山水，开山水诗派"}]},"广州":{"lng":113.26,"lat":23.13,"modern":"广州","remark":"南朝广州都督驻地，海外诸国商舶云集","capital":false,"eras":[{"k":"nanbei","from":420,"to":581,"modern":"广州","remark":"南朝广州都督驻地，海外诸国商舶云集"},{"k":"tang","from":618,"to":907,"modern":"广州","remark":"设市舶使，海上丝路起点"},{"k":"beisong","from":960,"to":1127,"modern":"广州","remark":"广南东路治所，开宝四年首置市舶司统管南海诸国贸易"},{"k":"nansong","from":1127,"to":1279,"modern":"广州","remark":"广南东路治所与南海大港，宋季市舶岁入之重镇"},{"k":"yuan","from":1279,"to":1368,"modern":"广州","remark":"江西行省广东道宣慰司治所，南海番舶贸易大港"},{"k":"ming","from":1368,"to":1644,"modern":"广州","remark":"广东承宣布政使司治所，南海海防与对外通商门户"},{"k":"qing","from":1644,"to":1912,"modern":"广州","remark":"十三行，一口通商"},{"k":"roc","from":1912,"to":1948,"modern":"广州","remark":"北伐出发地"}]},"历城":{"lng":117.0,"lat":36.65,"modern":"济南","remark":"齐州治所","capital":false,"eras":[{"k":"nanbei","from":420,"to":581,"modern":"济南","remark":"齐州治所"},{"k":"sui","from":581,"to":618,"modern":"济南","remark":"齐郡治所"}]},"陕州":{"lng":111.17,"lat":34.78,"modern":"三门峡","remark":"北魏太和中置陕州","capital":false,"eras":[{"k":"nanbei","from":420,"to":581,"modern":"三门峡","remark":"北魏太和中置陕州"},{"k":"sui","from":581,"to":618,"modern":"三门峡","remark":"崤函孔道，三门峡漕运"},{"k":"tang","from":618,"to":907,"modern":"三门峡","remark":"开元漕运，三门开山置仓"},{"k":"wudai","from":907,"to":960,"modern":"三门峡","remark":"保义军节度使治"},{"k":"beisong","from":960,"to":1127,"modern":"三门峡","remark":"永兴军路陕州"},{"k":"nansong","from":1127,"to":1279,"modern":"三门峡","remark":"金陕州"},{"k":"yuan","from":1279,"to":1368,"modern":"三门峡","remark":"河南府路陕州"},{"k":"ming","from":1368,"to":1644,"modern":"三门峡","remark":"河南府陕州"},{"k":"qing","from":1644,"to":1912,"modern":"三门峡","remark":"雍正二年升直隶州"}]},"伏俟城":{"lng":99.5,"lat":36.85,"modern":"青海湖西（吐谷浑）","remark":"吐谷浑可汗夸吕建都伏俟城","capital":false,"eras":[{"k":"nanbei","from":420,"to":581,"modern":"青海湖西（吐谷浑）","remark":"吐谷浑可汗夸吕建都伏俟城"},{"k":"tang","from":618,"to":907,"modern":"青海湖西（吐谷浑）","remark":"李靖破吐谷浑降服"}]},"大兴":{"lng":108.94,"lat":34.34,"modern":"西安","remark":"隋都，唐长安城前身","capital":true,"eras":[{"k":"sui","from":581,"to":618,"modern":"西安","remark":"隋都，唐长安城前身"}]},"东都洛阳":{"lng":112.45,"lat":34.62,"modern":"洛阳","remark":"隋东都（605年始建），运河与天下之中","capital":true,"eras":[{"k":"sui","from":581,"to":618,"modern":"洛阳","remark":"隋东都（605年始建），运河与天下之中"},{"k":"tang","from":618,"to":907,"modern":"洛阳","remark":"武周时为神都（690—705）；天祐中唐室迁都洛阳（904—907）"}]},"太原":{"lng":112.55,"lat":37.87,"modern":"太原","remark":"李渊起兵之地","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"太原","remark":"李渊起兵之地"},{"k":"wudai","from":907,"to":960,"modern":"太原","remark":"河东重镇，951 年起北汉都城"},{"k":"beisong","from":960,"to":1127,"modern":"太原","remark":"北汉都城，979 年城毁"},{"k":"yuan","from":1279,"to":1368,"modern":"太原","remark":"河东重镇"},{"k":"roc","from":1912,"to":1948,"modern":"太原","remark":"山西省会"}]},"岳州":{"lng":113.13,"lat":29.36,"modern":"岳阳","remark":"开皇中置巴州，寻改岳州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"岳阳","remark":"开皇中置巴州，寻改岳州"},{"k":"tang","from":618,"to":907,"modern":"岳阳","remark":"开元四年张说谪守岳州，始建岳阳楼"},{"k":"wudai","from":907,"to":960,"modern":"岳阳","remark":"楚马殷据有，洞庭水军要津"},{"k":"beisong","from":960,"to":1127,"modern":"岳阳","remark":"庆历五年滕子京重修岳阳楼，六年范仲淹作《岳阳楼记》"},{"k":"nansong","from":1127,"to":1279,"modern":"岳阳","remark":"荆湖北路，洞庭锁钥"}]},"朗州":{"lng":111.7,"lat":29.03,"modern":"常德","remark":"开皇九年置朗州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"常德","remark":"开皇九年置朗州"},{"k":"tang","from":618,"to":907,"modern":"常德","remark":"刘禹锡贬朗州司马十年，作《竹枝词》"},{"k":"wudai","from":907,"to":960,"modern":"常德","remark":"周行逢据朗州，湖南节度"}]},"衡州":{"lng":112.57,"lat":26.89,"modern":"衡阳","remark":"开皇九年置衡州，治衡阳","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"衡阳","remark":"开皇九年置衡州，治衡阳"},{"k":"tang","from":618,"to":907,"modern":"衡阳","remark":"回雁峰下，南岳衡山之南"},{"k":"wudai","from":907,"to":960,"modern":"衡阳","remark":"楚衡州"},{"k":"beisong","from":960,"to":1127,"modern":"衡阳","remark":"荆湖南路；石鼓书院"},{"k":"nansong","from":1127,"to":1279,"modern":"衡阳","remark":"湘南重镇"}]},"永州":{"lng":111.61,"lat":26.42,"modern":"永州","remark":"开皇九年置永州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"永州","remark":"开皇九年置永州"},{"k":"tang","from":618,"to":907,"modern":"永州","remark":"柳宗元贬永州司马十年，作《永州八记》"},{"k":"wudai","from":907,"to":960,"modern":"永州","remark":"楚永州"},{"k":"beisong","from":960,"to":1127,"modern":"永州","remark":"潇湘二水汇流"},{"k":"nansong","from":1127,"to":1279,"modern":"永州","remark":"荆湖南路永州"},{"k":"roc","from":1912,"to":1948,"modern":"永州","remark":""}]},"峡州":{"lng":111.29,"lat":30.69,"modern":"宜昌","remark":"开皇七年置峡州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"宜昌","remark":"开皇七年置峡州"},{"k":"tang","from":618,"to":907,"modern":"宜昌","remark":"三峡门户，入蜀水路起点"},{"k":"wudai","from":907,"to":960,"modern":"宜昌","remark":"荆南峡州"},{"k":"beisong","from":960,"to":1127,"modern":"宜昌","remark":"景祐三年欧阳修贬夷陵令"},{"k":"nansong","from":1127,"to":1279,"modern":"宜昌","remark":"荆湖北路峡州"}]},"宣州":{"lng":118.76,"lat":30.94,"modern":"宣城","remark":"开皇九年置宣州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"宣城","remark":"开皇九年置宣州"},{"k":"tang","from":618,"to":907,"modern":"宣城","remark":"李白屡登敬亭山、谢朓楼；宣州纸笔"},{"k":"wudai","from":907,"to":960,"modern":"宣城","remark":"南唐宣州"},{"k":"beisong","from":960,"to":1127,"modern":"宣城","remark":"江南东路宣州"}]},"滁州":{"lng":118.32,"lat":32.3,"modern":"滁州","remark":"开皇九年置滁州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"滁州","remark":"开皇九年置滁州"},{"k":"tang","from":618,"to":907,"modern":"滁州","remark":"韦应物《滁州西涧》"},{"k":"wudai","from":907,"to":960,"modern":"滁州","remark":"显德三年赵匡胤破南唐于清流关"},{"k":"beisong","from":960,"to":1127,"modern":"滁州","remark":"庆历五年欧阳修贬知滁州，六年作《醉翁亭记》"},{"k":"nansong","from":1127,"to":1279,"modern":"滁州","remark":"淮南东路滁州"},{"k":"yuan","from":1279,"to":1368,"modern":"滁州","remark":"扬州路滁州"},{"k":"ming","from":1368,"to":1644,"modern":"滁州","remark":"直隶滁州；明太祖发迹地"},{"k":"qing","from":1644,"to":1912,"modern":"滁州","remark":"直隶滁州"},{"k":"roc","from":1912,"to":1948,"modern":"滁州","remark":""}]},"湖州":{"lng":120.09,"lat":30.89,"modern":"湖州","remark":"仁寿二年置湖州，以滨太湖得名","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"湖州","remark":"仁寿二年置湖州，以滨太湖得名"},{"k":"tang","from":618,"to":907,"modern":"湖州","remark":"颜真卿守湖州，陆羽著《茶经》"},{"k":"wudai","from":907,"to":960,"modern":"湖州","remark":"吴越湖州"},{"k":"beisong","from":960,"to":1127,"modern":"湖州","remark":"元丰二年乌台诗案起于湖州任上"},{"k":"nansong","from":1127,"to":1279,"modern":"湖州","remark":"两浙西路湖州"},{"k":"roc","from":1912,"to":1948,"modern":"湖州","remark":""}]},"虔州":{"lng":114.94,"lat":25.83,"modern":"赣州","remark":"开皇九年置虔州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"赣州","remark":"开皇九年置虔州"},{"k":"tang","from":618,"to":907,"modern":"赣州","remark":"赣江上游，大庾岭北门"},{"k":"wudai","from":907,"to":960,"modern":"赣州","remark":"南唐虔州"},{"k":"beisong","from":960,"to":1127,"modern":"赣州","remark":"八境台；赣江漕运枢纽"}]},"吉州":{"lng":114.99,"lat":27.11,"modern":"吉安","remark":"开皇十年置吉州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"吉安","remark":"开皇十年置吉州"},{"k":"tang","from":618,"to":907,"modern":"吉安","remark":"江南西道吉州"},{"k":"wudai","from":907,"to":960,"modern":"吉安","remark":"南唐吉州"},{"k":"beisong","from":960,"to":1127,"modern":"吉安","remark":"欧阳修故里永丰；白鹭洲"},{"k":"nansong","from":1127,"to":1279,"modern":"吉安","remark":"文天祥故里，惶恐滩头"}]},"潮州":{"lng":116.62,"lat":23.66,"modern":"潮州","remark":"开皇十一年置潮州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"潮州","remark":"开皇十一年置潮州"},{"k":"tang","from":618,"to":907,"modern":"潮州","remark":"元和十四年韩愈贬潮州刺史，驱鳄兴学"},{"k":"wudai","from":907,"to":960,"modern":"潮州","remark":"南汉潮州"},{"k":"beisong","from":960,"to":1127,"modern":"潮州","remark":"广南东路潮州"},{"k":"nansong","from":1127,"to":1279,"modern":"潮州","remark":"韩江流域中心"},{"k":"roc","from":1912,"to":1948,"modern":"潮州","remark":""}]},"循州":{"lng":114.42,"lat":23.11,"modern":"惠州","remark":"开皇十年置循州，治归善","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"惠州","remark":"开皇十年置循州，治归善"},{"k":"tang","from":618,"to":907,"modern":"惠州","remark":"岭南循州，罗浮山麓"}]},"蒲州":{"lng":110.32,"lat":34.84,"modern":"运城·永济","remark":"蒲州治河东，蒲津桥","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"运城·永济","remark":"蒲州治河东，蒲津桥"},{"k":"tang","from":618,"to":907,"modern":"运城·永济","remark":"开元九年升河中府，置中都；鹳雀楼、蒲津铁牛"},{"k":"ming","from":1368,"to":1644,"modern":"运城·永济","remark":"平阳府蒲州"}]},"商州":{"lng":109.94,"lat":33.87,"modern":"商洛","remark":"开皇中改洛州为商州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"商洛","remark":"开皇中改洛州为商州"},{"k":"tang","from":618,"to":907,"modern":"商洛","remark":"武关道驿路，长安东南门户"},{"k":"wudai","from":907,"to":960,"modern":"商洛","remark":"商州"},{"k":"beisong","from":960,"to":1127,"modern":"商洛","remark":"永兴军路商州"},{"k":"nansong","from":1127,"to":1279,"modern":"商洛","remark":"宋金拉锯商州"},{"k":"yuan","from":1279,"to":1368,"modern":"商洛","remark":"奉元路商州"},{"k":"ming","from":1368,"to":1644,"modern":"商洛","remark":"西安府商州"},{"k":"qing","from":1644,"to":1912,"modern":"商洛","remark":"雍正三年升直隶州"}]},"邓州":{"lng":112.09,"lat":32.69,"modern":"南阳·邓州","remark":"开皇中置邓州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"南阳·邓州","remark":"开皇中置邓州"},{"k":"tang","from":618,"to":907,"modern":"南阳·邓州","remark":"山南东道邓州"},{"k":"wudai","from":907,"to":960,"modern":"南阳·邓州","remark":"威胜军节度使治"},{"k":"beisong","from":960,"to":1127,"modern":"南阳·邓州","remark":"庆历间范仲淹知邓州，作《岳阳楼记》于花洲书院"},{"k":"nansong","from":1127,"to":1279,"modern":"南阳·邓州","remark":"金邓州"},{"k":"yuan","from":1279,"to":1368,"modern":"南阳·邓州","remark":"南阳府邓州"},{"k":"ming","from":1368,"to":1644,"modern":"南阳·邓州","remark":"南阳府邓州"},{"k":"qing","from":1644,"to":1912,"modern":"南阳·邓州","remark":"南阳府邓州"}]},"梓州":{"lng":105.09,"lat":31.1,"modern":"绵阳·三台","remark":"开皇末置梓州","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"绵阳·三台","remark":"开皇末置梓州"},{"k":"tang","from":618,"to":907,"modern":"绵阳·三台","remark":"剑南东川节度使治；杜甫寓梓州作《闻官军收河南河北》"},{"k":"wudai","from":907,"to":960,"modern":"绵阳·三台","remark":"前蜀、后蜀东川节度"},{"k":"beisong","from":960,"to":1127,"modern":"绵阳·三台","remark":"梓州路治"}]},"随州":{"lng":113.38,"lat":31.69,"modern":"随州","remark":"隋文帝杨坚受封随国公之地，去“辶”定国号为隋","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"随州","remark":"隋文帝杨坚受封随国公之地，去“辶”定国号为隋"},{"k":"ming","from":1368,"to":1644,"modern":"随州","remark":"德安府北境重镇，控扼随枣走廊"},{"k":"qing","from":1644,"to":1912,"modern":"随州","remark":"德安府属州，鄂北粮棉重镇"},{"k":"roc","from":1912,"to":1948,"modern":"随州","remark":""}]},"历阳":{"lng":118.36,"lat":31.73,"modern":"马鞍山·和县","remark":"杜伏威据江淮称吴王，治历阳","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"马鞍山·和县","remark":"杜伏威据江淮称吴王，治历阳"},{"k":"tang","from":618,"to":907,"modern":"马鞍山·和县","remark":"杜伏威建立江淮吴政权，降唐封吴王"}]},"金城":{"lng":103.82,"lat":36.06,"modern":"兰州","remark":"薛举自称西秦霸王，称帝建都金城","capital":false,"eras":[{"k":"sui","from":581,"to":618,"modern":"兰州","remark":"薛举自称西秦霸王，称帝建都金城"},{"k":"tang","from":618,"to":907,"modern":"兰州","remark":"薛举西秦都城，唐武德二年平薛仁杲置兰州"}]},"扬州":{"lng":119.41,"lat":32.39,"modern":"扬州","remark":"“扬一益二”","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"扬州","remark":"“扬一益二”"},{"k":"wudai","from":907,"to":960,"modern":"扬州","remark":"吴都城"},{"k":"beisong","from":960,"to":1127,"modern":"扬州","remark":"淮南东路治所"},{"k":"nansong","from":1127,"to":1279,"modern":"扬州","remark":"淮东江防重镇"},{"k":"roc","from":1912,"to":1948,"modern":"扬州","remark":""}]},"幽州":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"范阳节度使治所，安禄山起兵之地","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"北京","remark":"范阳节度使治所，安禄山起兵之地"},{"k":"wudai","from":907,"to":960,"modern":"北京","remark":"936 年随燕云十六州入契丹"}]},"北都太原":{"lng":112.55,"lat":37.87,"modern":"太原","remark":"李唐龙兴之地；开元十一年升为北都，河东节度使治所","capital":true,"eras":[{"k":"tang","from":618,"to":907,"modern":"太原","remark":"李唐龙兴之地；开元十一年升为北都，河东节度使治所"}]},"沙州":{"lng":94.66,"lat":40.14,"modern":"敦煌","remark":"786 年陷于吐蕃；848 年张议潮归义军收复","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"敦煌","remark":"786 年陷于吐蕃；848 年张议潮归义军收复"},{"k":"wudai","from":907,"to":960,"modern":"敦煌","remark":"归义军"}]},"魏州":{"lng":115.15,"lat":36.28,"modern":"邯郸·大名","remark":"魏博节度使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"邯郸·大名","remark":"魏博节度使治所"},{"k":"wudai","from":907,"to":960,"modern":"邯郸·大名","remark":"后唐建号之地"}]},"青州":{"lng":118.47,"lat":36.7,"modern":"潍坊·青州","remark":"平卢节度使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"潍坊·青州","remark":"平卢节度使治所"},{"k":"wudai","from":907,"to":960,"modern":"潍坊·青州","remark":"山东重镇"},{"k":"beisong","from":960,"to":1127,"modern":"潍坊·青州","remark":"京东东路首府，范仲淹、富弼、欧阳修先后知青州"}]},"徐州":{"lng":117.18,"lat":34.26,"modern":"徐州","remark":"武宁军节度使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"徐州","remark":"武宁军节度使治所"},{"k":"roc","from":1912,"to":1948,"modern":"徐州","remark":""}]},"襄州":{"lng":112.12,"lat":32.01,"modern":"襄阳","remark":"山南东道治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"襄阳","remark":"山南东道治所"},{"k":"wudai","from":907,"to":960,"modern":"襄阳","remark":"山南东道重镇"}]},"苏州":{"lng":120.58,"lat":31.3,"modern":"苏州","remark":"江南东道治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"苏州","remark":"江南东道治所"},{"k":"beisong","from":960,"to":1127,"modern":"苏州","remark":"两浙富庶之地"},{"k":"ming","from":1368,"to":1644,"modern":"苏州","remark":"南直隶苏州府，全国赋税与丝绸棉纺工商业之冠"},{"k":"qing","from":1644,"to":1912,"modern":"苏州","remark":"江苏巡抚及江苏布政使驻地，乾隆《盛世滋生图》所绘天下繁华首府"},{"k":"roc","from":1912,"to":1948,"modern":"苏州","remark":""}]},"杭州":{"lng":120.15,"lat":30.27,"modern":"杭州","remark":"江南名郡","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"杭州","remark":"江南名郡"},{"k":"wudai","from":907,"to":960,"modern":"杭州","remark":"吴越都城"},{"k":"beisong","from":960,"to":1127,"modern":"杭州","remark":"两浙路治所，苏轼两任杭州整浚西湖筑苏堤，号“东南第一州”"},{"k":"yuan","from":1279,"to":1368,"modern":"杭州","remark":"马可·波罗盛赞的“天城”"},{"k":"ming","from":1368,"to":1644,"modern":"杭州","remark":"浙江承宣布政使司治所，运河钞关与东南丝茶商贸大都会"},{"k":"qing","from":1644,"to":1912,"modern":"杭州","remark":"浙江省会及杭州将军驻地，东南人文与商贸都会"},{"k":"roc","from":1912,"to":1948,"modern":"杭州","remark":""}]},"洪州":{"lng":115.89,"lat":28.68,"modern":"南昌","remark":"江南西道治所，《滕王阁序》","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"南昌","remark":"江南西道治所，《滕王阁序》"},{"k":"wudai","from":907,"to":960,"modern":"南昌","remark":"南唐南都"},{"k":"beisong","from":960,"to":1127,"modern":"南昌","remark":"江南西路治所"}]},"潭州":{"lng":112.94,"lat":28.23,"modern":"长沙","remark":"湖南观察使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"长沙","remark":"湖南观察使治所"},{"k":"beisong","from":960,"to":1127,"modern":"长沙","remark":"荆湖南路治所，岳麓书院"},{"k":"nansong","from":1127,"to":1279,"modern":"长沙","remark":"荆湖南路治所"}]},"福州":{"lng":119.3,"lat":26.08,"modern":"福州","remark":"福建观察使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"福州","remark":"福建观察使治所"},{"k":"wudai","from":907,"to":960,"modern":"福州","remark":"闽都城"},{"k":"beisong","from":960,"to":1127,"modern":"福州","remark":"福建路治所"},{"k":"nansong","from":1127,"to":1279,"modern":"福州","remark":"福建路治所"},{"k":"roc","from":1912,"to":1948,"modern":"福州","remark":"福建省会"}]},"桂州":{"lng":110.29,"lat":25.27,"modern":"桂林","remark":"桂管经略使治所","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"桂林","remark":"桂管经略使治所"},{"k":"wudai","from":907,"to":960,"modern":"桂林","remark":"岭北重镇"},{"k":"beisong","from":960,"to":1127,"modern":"桂林","remark":"广南西路治所"}]},"灵州":{"lng":106.34,"lat":38.1,"modern":"吴忠·灵武","remark":"朔方节度使治所，唐肃宗即位处","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"吴忠·灵武","remark":"朔方节度使治所，唐肃宗即位处"},{"k":"qing","from":1644,"to":1912,"modern":"吴忠·灵武","remark":"宁夏府河东重镇，引黄古灌区秦渠、汉延渠要冲"}]},"池州":{"lng":117.49,"lat":30.66,"modern":"池州","remark":"杜牧刺池州，《清明》杏花村","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"池州","remark":"杜牧刺池州，《清明》杏花村"},{"k":"wudai","from":907,"to":960,"modern":"池州","remark":"南唐池州"},{"k":"beisong","from":960,"to":1127,"modern":"池州","remark":"江南东路池州"},{"k":"nansong","from":1127,"to":1279,"modern":"池州","remark":"长江防线池州"},{"k":"roc","from":1912,"to":1948,"modern":"池州","remark":""}]},"宿州":{"lng":116.96,"lat":33.65,"modern":"宿州","remark":"元和四年置宿州，汴河要冲","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"宿州","remark":"元和四年置宿州，汴河要冲"},{"k":"wudai","from":907,"to":960,"modern":"宿州","remark":"汴河宿州"},{"k":"beisong","from":960,"to":1127,"modern":"宿州","remark":"汴河漕运重镇"},{"k":"nansong","from":1127,"to":1279,"modern":"宿州","remark":"隆兴元年符离之战"},{"k":"yuan","from":1279,"to":1368,"modern":"宿州","remark":"归德府宿州"},{"k":"ming","from":1368,"to":1644,"modern":"宿州","remark":"凤阳府宿州"},{"k":"qing","from":1644,"to":1912,"modern":"宿州","remark":"凤阳府宿州"},{"k":"roc","from":1912,"to":1948,"modern":"宿州","remark":""}]},"当涂":{"lng":118.5,"lat":31.57,"modern":"马鞍山·当涂","remark":"李白终老当涂，葬青山","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"马鞍山·当涂","remark":"李白终老当涂，葬青山"},{"k":"wudai","from":907,"to":960,"modern":"马鞍山·当涂","remark":"南唐当涂"}]},"柳州":{"lng":109.42,"lat":24.33,"modern":"柳州","remark":"元和十年柳宗元任柳州刺史，终于柳州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"柳州","remark":"元和十年柳宗元任柳州刺史，终于柳州"},{"k":"wudai","from":907,"to":960,"modern":"柳州","remark":"南汉柳州"},{"k":"beisong","from":960,"to":1127,"modern":"柳州","remark":"广南西路柳州"},{"k":"nansong","from":1127,"to":1279,"modern":"柳州","remark":"柳江中游"},{"k":"roc","from":1912,"to":1948,"modern":"柳州","remark":""}]},"儋州":{"lng":109.58,"lat":19.52,"modern":"儋州","remark":"武德五年置儋州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"儋州","remark":"武德五年置儋州"},{"k":"ming","from":1368,"to":1644,"modern":"儋州","remark":"琼州府儋州"},{"k":"qing","from":1644,"to":1912,"modern":"儋州","remark":"琼州府儋州"},{"k":"roc","from":1912,"to":1948,"modern":"儋州","remark":""}]},"澶州":{"lng":115.03,"lat":35.76,"modern":"濮阳","remark":"武德四年置澶州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"濮阳","remark":"武德四年置澶州"},{"k":"wudai","from":907,"to":960,"modern":"濮阳","remark":"黄河渡口，镇宁军"},{"k":"beisong","from":960,"to":1127,"modern":"濮阳","remark":"景德元年澶渊之盟于此"}]},"播州":{"lng":106.93,"lat":27.72,"modern":"遵义","remark":"贞观十三年置播州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"遵义","remark":"贞观十三年置播州"},{"k":"beisong","from":960,"to":1127,"modern":"遵义","remark":"杨氏世守播州"},{"k":"nansong","from":1127,"to":1279,"modern":"遵义","remark":"杨氏筑海龙屯以御蒙古"},{"k":"ming","from":1368,"to":1644,"modern":"遵义","remark":"万历二十八年平播之役，改土归流"}]},"瓜州":{"lng":96.21,"lat":40.25,"modern":"酒泉·瓜州","remark":"玄奘夜渡葫芦河西行处；张议潮归义军起兵","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"酒泉·瓜州","remark":"玄奘夜渡葫芦河西行处；张议潮归义军起兵"},{"k":"wudai","from":907,"to":960,"modern":"酒泉·瓜州","remark":"归义军瓜州"},{"k":"beisong","from":960,"to":1127,"modern":"酒泉·瓜州","remark":"西夏西平监军司"},{"k":"yuan","from":1279,"to":1368,"modern":"酒泉·瓜州","remark":"沙州路瓜州"}]},"楚州":{"lng":119.14,"lat":33.5,"modern":"淮安","remark":"淮南道重镇，大运河淮水交汇漕运枢纽","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"淮安","remark":"淮南道重镇，大运河淮水交汇漕运枢纽"},{"k":"beisong","from":960,"to":1127,"modern":"淮安","remark":"淮南东路重镇，汴河入淮咽喉"},{"k":"nansong","from":1127,"to":1279,"modern":"淮安","remark":"韩世忠、梁红玉驻守楚州控扼淮东抗金前线"}]},"温州":{"lng":120.66,"lat":28.01,"modern":"温州","remark":"唐高宗上元二年析括州置温州，浙南良港","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"温州","remark":"唐高宗上元二年析括州置温州，浙南良港"},{"k":"beisong","from":960,"to":1127,"modern":"温州","remark":"两浙路海贸与造船重镇"},{"k":"roc","from":1912,"to":1948,"modern":"温州","remark":""}]},"婺州":{"lng":119.65,"lat":29.08,"modern":"金华","remark":"江南东道名州，骆宾王、张志和故里","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"金华","remark":"江南东道名州，骆宾王、张志和故里"},{"k":"beisong","from":960,"to":1127,"modern":"金华","remark":"两浙路重镇，抗金名将宗泽故里"}]},"衢州":{"lng":118.87,"lat":28.97,"modern":"衢州","remark":"武德四年置衢州，控浙闽赣皖四省通衢","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"衢州","remark":"武德四年置衢州，控浙闽赣皖四省通衢"},{"k":"nansong","from":1127,"to":1279,"modern":"衢州","remark":"建炎南渡衍圣公孔端友奉圣像赐家衢州，成孔氏南宗"},{"k":"roc","from":1912,"to":1948,"modern":"衢州","remark":""}]},"颍州":{"lng":115.81,"lat":32.89,"modern":"阜阳","remark":"河南道汝颍重镇","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"阜阳","remark":"河南道汝颍重镇"},{"k":"beisong","from":960,"to":1127,"modern":"阜阳","remark":"晏殊、欧阳修、吕公著、苏轼先后知颍州"},{"k":"ming","from":1368,"to":1644,"modern":"阜阳","remark":"领太和、蒙城诸县，控扼颍水航道"}]},"海州":{"lng":119.18,"lat":34.59,"modern":"连云港","remark":"河南道滨海重镇，唐代对新罗海路门户","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"连云港","remark":"河南道滨海重镇，唐代对新罗海路门户"},{"k":"nansong","from":1127,"to":1279,"modern":"连云港","remark":"绍兴三十一年魏胜起义收复海州，抗金山东重镇"},{"k":"ming","from":1368,"to":1644,"modern":"连云港","remark":"淮安府北境海防重镇，云台山海运要冲"},{"k":"qing","from":1644,"to":1912,"modern":"连云港","remark":"雍正二年升海州直隶州，淮北纲盐集散中枢"}]},"泸州":{"lng":105.44,"lat":28.89,"modern":"泸州","remark":"剑南道川南重镇，控扼长江与沱江交汇","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"泸州","remark":"剑南道川南重镇，控扼长江与沱江交汇"},{"k":"nansong","from":1127,"to":1279,"modern":"泸州","remark":"余玠筑神臂城据江险坚守抗蒙三十四年"},{"k":"ming","from":1368,"to":1644,"modern":"泸州","remark":"四川布政司直隶州，川南水陆咽喉"},{"k":"qing","from":1644,"to":1912,"modern":"泸州","remark":"川南永宁道治所，川盐济楚与酿酒名城"},{"k":"roc","from":1912,"to":1948,"modern":"泸州","remark":""}]},"通州":{"lng":107.5,"lat":31.21,"modern":"达州","remark":"元稹贬任通州司马，与白居易唱和于此","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"达州","remark":"元稹贬任通州司马，与白居易唱和于此"},{"k":"wudai","from":907,"to":960,"modern":"南通","remark":"后周显德五年克江北始置通州，扼长江北口"},{"k":"ming","from":1368,"to":1644,"modern":"南通","remark":"扬州府江海门户，嘉靖三十三年倭战狼山大捷地"},{"k":"qing","from":1644,"to":1912,"modern":"南通","remark":"光绪末状元张謇创大生纱厂与通州师范，实业救国典范"}]},"眉州":{"lng":103.85,"lat":30.08,"modern":"眉山","remark":"剑南道文教名邦","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"眉山","remark":"剑南道文教名邦"},{"k":"beisong","from":960,"to":1127,"modern":"眉山","remark":"成都府路文献名邦，“三苏”苏洵、苏轼、苏辙故里"},{"k":"ming","from":1368,"to":1644,"modern":"眉山","remark":"洪武九年改眉州直隶州，修葺三苏祠传扬文脉"},{"k":"qing","from":1644,"to":1912,"modern":"眉山","remark":"四川眉州直隶州，康熙四年重修三苏祠"}]},"利州":{"lng":105.84,"lat":32.44,"modern":"广元","remark":"川北门户，武则天故里","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"广元","remark":"川北门户，武则天故里"},{"k":"nansong","from":1127,"to":1279,"modern":"广元","remark":"利州路治所，吴玠、吴璘经略蜀口大本营"}]},"抚州":{"lng":116.36,"lat":27.98,"modern":"抚州","remark":"江南西道名州，颜真卿任抚州刺史撰《麻姑山仙坛记》","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"抚州","remark":"江南西道名州，颜真卿任抚州刺史撰《麻姑山仙坛记》"},{"k":"beisong","from":960,"to":1127,"modern":"抚州","remark":"江南西路文脉之地，王安石、晏殊、曾巩故里"},{"k":"roc","from":1912,"to":1948,"modern":"抚州","remark":""}]},"信州":{"lng":117.94,"lat":28.45,"modern":"上饶","remark":"乾元元年析饶、衡、建、抚四州地置信州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"上饶","remark":"乾元元年析饶、衡、建、抚四州地置信州"},{"k":"nansong","from":1127,"to":1279,"modern":"上饶","remark":"朱陆鹅湖之会讲学处，辛弃疾闲居上饶带湖"}]},"均州":{"lng":111.08,"lat":32.54,"modern":"十堰·丹江口","remark":"山南东道武当山麓重镇，唐中宗庐陵王曾迁居于此","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"十堰·丹江口","remark":"山南东道武当山麓重镇，唐中宗庐陵王曾迁居于此"},{"k":"nansong","from":1127,"to":1279,"modern":"十堰·丹江口","remark":"京西南路汉水重镇，绍兴和议后宋金前哨"},{"k":"ming","from":1368,"to":1644,"modern":"十堰·丹江口","remark":"永乐十年敕建武当山宫观群，尊为大岳太和山"},{"k":"qing","from":1644,"to":1912,"modern":"十堰·丹江口","remark":"襄阳府属州，控扼汉水与武当山"}]},"郴州":{"lng":113.01,"lat":25.77,"modern":"郴州","remark":"江南西道南境门户，韩愈、刘禹锡曾谪居经行","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"郴州","remark":"江南西道南境门户，韩愈、刘禹锡曾谪居经行"},{"k":"ming","from":1368,"to":1644,"modern":"郴州","remark":"湖广南境直隶州，扼湘粤摺岭骑田古道"},{"k":"qing","from":1644,"to":1912,"modern":"郴州","remark":"湖南郴州直隶州，湘粤古道与铅铜矿政重镇"},{"k":"roc","from":1912,"to":1948,"modern":"郴州","remark":""}]},"端州":{"lng":112.47,"lat":23.05,"modern":"肇庆","remark":"西江咽喉，盛产文房名品端砚","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"肇庆","remark":"西江咽喉，盛产文房名品端砚"},{"k":"beisong","from":960,"to":1127,"modern":"肇庆","remark":"包拯知端州不持一砚归；重和元年升肇庆府"}]},"梧州":{"lng":111.28,"lat":23.48,"modern":"梧州","remark":"岭南道西江与桂江交汇要冲","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"梧州","remark":"岭南道西江与桂江交汇要冲"},{"k":"roc","from":1912,"to":1948,"modern":"梧州","remark":""}]},"庆州":{"lng":107.64,"lat":35.71,"modern":"庆阳","remark":"关内道陇东屏蔽","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"庆阳","remark":"关内道陇东屏蔽"},{"k":"beisong","from":960,"to":1127,"modern":"庆阳","remark":"环庆路经略安抚使治所，范仲淹筑大顺城御夏"}]},"代州":{"lng":112.96,"lat":39.07,"modern":"忻州·代县","remark":"河东道北门，控扼雁门关","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"忻州·代县","remark":"河东道北门，控扼雁门关"},{"k":"beisong","from":960,"to":1127,"modern":"忻州·代县","remark":"河东路北门，杨家将镇守代州大破辽军于雁门"},{"k":"ming","from":1368,"to":1644,"modern":"忻州·代县","remark":"九边山西镇重地，筑代州砖城与边靖楼督防雁门"},{"k":"qing","from":1644,"to":1912,"modern":"忻州·代县","remark":"山西直隶州，雁门关道商旅枢纽"}]},"登州":{"lng":120.76,"lat":37.8,"modern":"烟台","remark":"河南道登州治蓬莱，唐代经略辽东与通航新罗、日本之北方第一海港","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"烟台","remark":"河南道登州治蓬莱，唐代经略辽东与通航新罗、日本之北方第一海港"},{"k":"beisong","from":960,"to":1127,"modern":"烟台","remark":"京东东路海防重镇，元丰八年苏轼知登州五日，作《登州海市》诗"},{"k":"nansong","from":1127,"to":1279,"modern":"烟台","remark":"金代山东东路海防名州，王重阳于昆嵛山、宁海创全真道收北七真"}]},"汀州":{"lng":117.02,"lat":25.08,"modern":"龙岩","remark":"开元二十四年（736年）置汀州，与福、建、泉、漳合称唐代福建五州","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"龙岩","remark":"开元二十四年（736年）置汀州，与福、建、泉、漳合称唐代福建五州"},{"k":"beisong","from":960,"to":1127,"modern":"龙岩","remark":"福建路闽西重镇，客家先民南迁聚居大本营，享有“客家首府”之称"},{"k":"nansong","from":1127,"to":1279,"modern":"龙岩","remark":"闽西山川形胜要地，宋末文天祥抗元曾屯兵汀州经营闽赣"}]},"泉州":{"lng":118.68,"lat":24.87,"modern":"泉州","remark":"景云二年（711年）改武荣州为泉州，唐代四大外贸海港之一","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"泉州","remark":"景云二年（711年）改武荣州为泉州，唐代四大外贸海港之一"},{"k":"beisong","from":960,"to":1127,"modern":"泉州","remark":"设市舶司"},{"k":"nansong","from":1127,"to":1279,"modern":"泉州","remark":"东方第一大港"},{"k":"yuan","from":1279,"to":1368,"modern":"泉州","remark":"刺桐港"},{"k":"roc","from":1912,"to":1948,"modern":"泉州","remark":""}]},"漳州":{"lng":117.65,"lat":24.51,"modern":"漳州","remark":"垂拱二年（686年）陈元光请置漳州，开漳圣王经营闽南之始","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"漳州","remark":"垂拱二年（686年）陈元光请置漳州，开漳圣王经营闽南之始"},{"k":"roc","from":1912,"to":1948,"modern":"漳州","remark":""}]},"润州":{"lng":119.45,"lat":32.2,"modern":"镇江","remark":"江南东道重镇、浙西观察使（镇海军节度使）治所，扼大运河与长江交汇锁钥","capital":false,"eras":[{"k":"tang","from":618,"to":907,"modern":"镇江","remark":"江南东道重镇、浙西观察使（镇海军节度使）治所，扼大运河与长江交汇锁钥"},{"k":"wudai","from":907,"to":960,"modern":"镇江","remark":"杨吴与南唐京口江防重镇，拱卫东都江都与国都金陵之北门"},{"k":"beisong","from":960,"to":1127,"modern":"镇江","remark":"两浙路重镇（政和三年升镇江府），王安石瓜洲渡江赋诗与沈括梦溪园所在地"}]},"东京开封府":{"lng":114.31,"lat":34.8,"modern":"开封","remark":"后梁、后晋、后汉、后周都城","capital":true,"eras":[{"k":"wudai","from":907,"to":960,"modern":"开封","remark":"后梁、后晋、后汉、后周都城"}]},"上京临潢府":{"lng":119.38,"lat":43.97,"modern":"赤峰·巴林左旗","remark":"契丹/辽上京","capital":false,"eras":[{"k":"wudai","from":907,"to":960,"modern":"赤峰·巴林左旗","remark":"契丹/辽上京"},{"k":"beisong","from":960,"to":1127,"modern":"赤峰·巴林左旗","remark":"辽都城"}]},"大理":{"lng":100.27,"lat":25.61,"modern":"大理","remark":"937年段思平建大理国","capital":false,"eras":[{"k":"wudai","from":907,"to":960,"modern":"大理","remark":"937年段思平建大理国"},{"k":"beisong","from":960,"to":1127,"modern":"大理","remark":"大理国都"},{"k":"nansong","from":1127,"to":1279,"modern":"大理","remark":"大理国都"},{"k":"roc","from":1912,"to":1948,"modern":"大理","remark":""}]},"河中府":{"lng":110.32,"lat":34.84,"modern":"运城·永济","remark":"护国军节度使治","capital":false,"eras":[{"k":"wudai","from":907,"to":960,"modern":"运城·永济","remark":"护国军节度使治"},{"k":"beisong","from":960,"to":1127,"modern":"运城·永济","remark":"永兴军路河中府；普救寺"},{"k":"nansong","from":1127,"to":1279,"modern":"运城·永济","remark":"金河中府"},{"k":"yuan","from":1279,"to":1368,"modern":"运城·永济","remark":"晋宁路河中府"}]},"秀州":{"lng":120.75,"lat":30.75,"modern":"嘉兴","remark":"吴越国文穆王钱元瓘析杭州嘉兴县置秀州","capital":false,"eras":[{"k":"wudai","from":907,"to":960,"modern":"嘉兴","remark":"吴越国文穆王钱元瓘析杭州嘉兴县置秀州"},{"k":"beisong","from":960,"to":1127,"modern":"嘉兴","remark":"两浙路浙西粮仓，陆贽故里"}]},"东京":{"lng":114.31,"lat":34.8,"modern":"开封","remark":"《清明上河图》所绘","capital":true,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"开封","remark":"《清明上河图》所绘"}]},"江宁":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"975 年前为南唐都金陵","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"南京","remark":"975 年前为南唐都金陵"},{"k":"qing","from":1644,"to":1912,"modern":"南京","remark":"两江总督驻地（1853 年太平军攻占改称天京）"},{"k":"qing","from":1644,"to":1912,"modern":"南京","remark":"两江总督驻地（1864 年湘军攻克天京复置）"}]},"兴庆府":{"lng":106.23,"lat":38.49,"modern":"银川","remark":"西夏都城","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"银川","remark":"西夏都城"},{"k":"nansong","from":1127,"to":1279,"modern":"银川","remark":"西夏都城"}]},"会宁府":{"lng":126.97,"lat":45.54,"modern":"哈尔滨·阿城","remark":"金上京","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"哈尔滨·阿城","remark":"金上京"},{"k":"nansong","from":1127,"to":1279,"modern":"哈尔滨·阿城","remark":"金上京"}]},"京兆府":{"lng":108.94,"lat":34.34,"modern":"西安","remark":"永兴军路治所","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"西安","remark":"永兴军路治所"},{"k":"nansong","from":1127,"to":1279,"modern":"西安","remark":"金京兆府路治所"}]},"济南府":{"lng":117.0,"lat":36.65,"modern":"济南","remark":"京东路重镇","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"济南","remark":"京东路重镇"},{"k":"nansong","from":1127,"to":1279,"modern":"济南","remark":"金山东西路治所"},{"k":"ming","from":1368,"to":1644,"modern":"济南","remark":"山东布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"济南","remark":"山东省会"}]},"西宁州":{"lng":101.78,"lat":36.62,"modern":"西宁","remark":"故青唐城，1104 年收复置陇右都护府","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"西宁","remark":"故青唐城，1104 年收复置陇右都护府"},{"k":"nansong","from":1127,"to":1279,"modern":"西宁","remark":"唃厮啰青唐故地，宋金夏交争"},{"k":"yuan","from":1279,"to":1368,"modern":"西宁","remark":"甘肃行省西宁州，通吐蕃孔道"}]},"太平州":{"lng":118.5,"lat":31.57,"modern":"马鞍山·当涂","remark":"太平兴国二年置太平州","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"马鞍山·当涂","remark":"太平兴国二年置太平州"},{"k":"nansong","from":1127,"to":1279,"modern":"马鞍山·当涂","remark":"绍兴三十一年虞允文采石大捷"}]},"惠州":{"lng":114.42,"lat":23.11,"modern":"惠州","remark":"绍圣元年苏轼贬惠州，“日啖荔枝三百颗”","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"惠州","remark":"绍圣元年苏轼贬惠州，“日啖荔枝三百颗”"},{"k":"nansong","from":1127,"to":1279,"modern":"惠州","remark":"广南东路惠州"},{"k":"roc","from":1912,"to":1948,"modern":"惠州","remark":""}]},"昌化军":{"lng":109.58,"lat":19.52,"modern":"儋州","remark":"绍圣四年苏轼贬儋州，居桄榔庵、讲学载酒堂","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"儋州","remark":"绍圣四年苏轼贬儋州，居桄榔庵、讲学载酒堂"},{"k":"nansong","from":1127,"to":1279,"modern":"儋州","remark":"琼管昌化军"}]},"锦州":{"lng":121.13,"lat":41.1,"modern":"锦州","remark":"辽置锦州临海军","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"锦州","remark":"辽置锦州临海军"},{"k":"nansong","from":1127,"to":1279,"modern":"锦州","remark":"金锦州"},{"k":"yuan","from":1279,"to":1368,"modern":"锦州","remark":"大宁路锦州"},{"k":"roc","from":1912,"to":1948,"modern":"锦州","remark":""}]},"景德镇":{"lng":117.18,"lat":29.27,"modern":"景德镇","remark":"宋真宗景德元年诏昌南镇进御瓷书“景德年制”得名","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"景德镇","remark":"宋真宗景德元年诏昌南镇进御瓷书“景德年制”得名"},{"k":"ming","from":1368,"to":1644,"modern":"景德镇","remark":"珠山设御器厂督造宫廷瓷器，青花斗彩冠绝天下"},{"k":"qing","from":1644,"to":1912,"modern":"景德镇","remark":"清代四大名镇之首，臧应选、唐英先后督陶"},{"k":"roc","from":1912,"to":1948,"modern":"景德镇","remark":""}]},"亳州":{"lng":115.78,"lat":33.87,"modern":"亳州","remark":"淮南东路名州，宋真宗奉老子故里升集庆军","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"亳州","remark":"淮南东路名州，宋真宗奉老子故里升集庆军"},{"k":"yuan","from":1279,"to":1368,"modern":"亳州","remark":"1355年刘福通奉韩林儿于亳州称帝，建龙凤大宋政权"},{"k":"ming","from":1368,"to":1644,"modern":"亳州","remark":"凤阳府属北境重镇，皖北药材商贸都会"},{"k":"qing","from":1644,"to":1912,"modern":"亳州","remark":"涡河航运商埠，建山陕会馆（花戏楼）汇集南北药商"},{"k":"roc","from":1912,"to":1948,"modern":"亳州","remark":""}]},"盐城":{"lng":120.16,"lat":33.35,"modern":"盐城","remark":"范仲淹任西溪盐官倡筑百里捍海堰（范公堤）","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"盐城","remark":"范仲淹任西溪盐官倡筑百里捍海堰（范公堤）"},{"k":"ming","from":1368,"to":1644,"modern":"盐城","remark":"两淮盐运司伍祐、新兴诸盐场重镇"},{"k":"qing","from":1644,"to":1912,"modern":"盐城","remark":"淮安府属产盐大县，苏北水网重镇"},{"k":"roc","from":1912,"to":1948,"modern":"盐城","remark":"1941年皖南事变后新四军于盐城重建军部"}]},"古格":{"lng":79.8,"lat":31.48,"modern":"阿里","remark":"吐蕃王室后裔建古格王朝，迎阿底峡驻锡托林寺","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"阿里","remark":"吐蕃王室后裔建古格王朝，迎阿底峡驻锡托林寺"},{"k":"ming","from":1368,"to":1644,"modern":"阿里","remark":"古格王国晚期重绘托林寺与札达红白殿壁画"}]},"南剑州":{"lng":118.18,"lat":26.64,"modern":"南平","remark":"福建路闽中重镇，将乐杨时“程门立雪”倡道东南，开闽学先河","capital":false,"eras":[{"k":"beisong","from":960,"to":1127,"modern":"南平","remark":"福建路闽中重镇，将乐杨时“程门立雪”倡道东南，开闽学先河"},{"k":"nansong","from":1127,"to":1279,"modern":"南平","remark":"闽学四先生源流重地，建炎四年（1130年）朱熹诞生于尤溪县南溪书院"}]},"临安":{"lng":120.15,"lat":30.27,"modern":"杭州","remark":"南宋行在","capital":true,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"杭州","remark":"南宋行在"}]},"鄂州":{"lng":114.31,"lat":30.59,"modern":"武汉","remark":"荆湖北路重镇，岳飞驻军鄂州北伐，南宋中游江防核心","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"武汉","remark":"荆湖北路重镇，岳飞驻军鄂州北伐，南宋中游江防核心"},{"k":"roc","from":1912,"to":1948,"modern":"鄂州","remark":""}]},"哈拉和林":{"lng":102.85,"lat":47.2,"modern":"哈拉和林（蒙古国）","remark":"蒙古帝国都城","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"哈拉和林（蒙古国）","remark":"蒙古帝国都城"},{"k":"yuan","from":1279,"to":1368,"modern":"哈拉和林（蒙古国）","remark":"岭北行省治所"}]},"太原府":{"lng":112.55,"lat":37.87,"modern":"太原","remark":"金河东北路治所","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"太原","remark":"金河东北路治所"},{"k":"ming","from":1368,"to":1644,"modern":"太原","remark":"山西布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"太原","remark":"山西省会"}]},"常德府":{"lng":111.7,"lat":29.03,"modern":"常德","remark":"乾道元年升常德府，始得今名","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"常德","remark":"乾道元年升常德府，始得今名"},{"k":"ming","from":1368,"to":1644,"modern":"常德","remark":"常德府治武陵"},{"k":"qing","from":1644,"to":1912,"modern":"常德","remark":"湘西北门户"}]},"宁国府":{"lng":118.76,"lat":30.94,"modern":"宣城","remark":"乾道二年升宁国府","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"宣城","remark":"乾道二年升宁国府"},{"k":"ming","from":1368,"to":1644,"modern":"宣城","remark":"宁国府治宣城"},{"k":"qing","from":1644,"to":1912,"modern":"宣城","remark":"宁国府治宣城"}]},"赣州":{"lng":114.94,"lat":25.83,"modern":"赣州","remark":"绍兴二十三年改虔州为赣州；辛弃疾郁孤台词","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"赣州","remark":"绍兴二十三年改虔州为赣州；辛弃疾郁孤台词"},{"k":"roc","from":1912,"to":1948,"modern":"赣州","remark":""}]},"泰安州":{"lng":117.12,"lat":36.19,"modern":"泰安","remark":"金大定二十二年置泰安州","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"泰安","remark":"金大定二十二年置泰安州"},{"k":"yuan","from":1279,"to":1368,"modern":"泰安","remark":"中书省直辖泰安州（至元五年析东平路隶省部）"},{"k":"ming","from":1368,"to":1644,"modern":"泰安","remark":"济南府泰安州"}]},"潼川府":{"lng":105.09,"lat":31.1,"modern":"绵阳·三台","remark":"重和元年升潼川府","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"绵阳·三台","remark":"重和元年升潼川府"},{"k":"yuan","from":1279,"to":1368,"modern":"绵阳·三台","remark":"潼川府"},{"k":"qing","from":1644,"to":1912,"modern":"绵阳·三台","remark":"雍正十二年升潼川府"}]},"嘉兴府":{"lng":120.75,"lat":30.75,"modern":"嘉兴","remark":"宋孝宗潜邸，庆元元年升秀州为嘉兴府","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"嘉兴","remark":"宋孝宗潜邸，庆元元年升秀州为嘉兴府"},{"k":"ming","from":1368,"to":1644,"modern":"嘉兴","remark":"江南丝绸赋税重地，王江泾抗倭大捷古战场"},{"k":"qing","from":1644,"to":1912,"modern":"嘉兴","remark":"浙西漕粮丝绸大府，朱彝尊、沈曾植故里"}]},"嘉定府":{"lng":103.77,"lat":29.55,"modern":"乐山","remark":"宋宁宗庆元二年升嘉州为嘉定府","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"乐山","remark":"宋宁宗庆元二年升嘉州为嘉定府"},{"k":"qing","from":1644,"to":1912,"modern":"乐山","remark":"雍正十二年复升嘉定州为府，五通桥盐业与夹江手工竹纸繁盛"}]},"阶州":{"lng":104.92,"lat":33.4,"modern":"陇南","remark":"南宋西和、阶、成、凤“川陕四州”前线重镇","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"陇南","remark":"南宋西和、阶、成、凤“川陕四州”前线重镇"},{"k":"ming","from":1368,"to":1644,"modern":"陇南","remark":"陕西巩昌府南境门户，控扼陇蜀栈道"},{"k":"qing","from":1644,"to":1912,"modern":"陇南","remark":"雍正七年升阶州直隶州，陇南茶马要道"}]},"宝庆府":{"lng":111.47,"lat":27.24,"modern":"邵阳","remark":"宋理宗宝庆元年以潜邸升邵州为宝庆府","capital":false,"eras":[{"k":"nansong","from":1127,"to":1279,"modern":"邵阳","remark":"宋理宗宝庆元年以潜邸升邵州为宝庆府"},{"k":"ming","from":1368,"to":1644,"modern":"邵阳","remark":"湖广湘西南重镇，岷王藩府曾移驻于此"},{"k":"qing","from":1644,"to":1912,"modern":"邵阳","remark":"《海国图志》作者魏源与湘军名将刘长佑故里"}]},"大都":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"元都，今北京城格局由此奠定","capital":true,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"北京","remark":"元都，今北京城格局由此奠定"}]},"辽阳":{"lng":123.24,"lat":41.27,"modern":"辽阳","remark":"辽阳行省治所","capital":false,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"辽阳","remark":"辽阳行省治所"},{"k":"ming","from":1368,"to":1644,"modern":"辽阳","remark":"辽东都司治所；1621 年后金攻占并迁都于此（东京）"},{"k":"roc","from":1912,"to":1948,"modern":"辽阳","remark":""}]},"开州":{"lng":115.03,"lat":35.76,"modern":"濮阳","remark":"大名路开州","capital":false,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"濮阳","remark":"大名路开州"},{"k":"ming","from":1368,"to":1644,"modern":"濮阳","remark":"大名府开州"},{"k":"qing","from":1644,"to":1912,"modern":"濮阳","remark":"大名府开州"}]},"火州":{"lng":89.53,"lat":42.85,"modern":"吐鲁番","remark":"元火州","capital":false,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"吐鲁番","remark":"元火州"},{"k":"ming","from":1368,"to":1644,"modern":"吐鲁番","remark":"吐鲁番地面"}]},"崖州":{"lng":109.18,"lat":18.36,"modern":"三亚","remark":"黄道婆居崖州水南村习黎族纺织术归传松江","capital":false,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"三亚","remark":"黄道婆居崖州水南村习黎族纺织术归传松江"},{"k":"ming","from":1368,"to":1644,"modern":"三亚","remark":"琼州府南境海防州城，“海外衣冠盛事”文教昌明"},{"k":"qing","from":1644,"to":1912,"modern":"三亚","remark":"光绪三十一年升崖州直隶州，统领海南岛南部四县"}]},"帕竹":{"lng":91.77,"lat":29.24,"modern":"山南","remark":"帕木竹巴绛曲坚赞统一卫藏，以山南泽当为中心","capital":false,"eras":[{"k":"yuan","from":1279,"to":1368,"modern":"山南","remark":"帕木竹巴绛曲坚赞统一卫藏，以山南泽当为中心"},{"k":"ming","from":1368,"to":1644,"modern":"山南","remark":"永乐四年封帕竹第悉阐化王，世袭统领山南卫藏"}]},"顺天府":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"1421 年起为京师；紫禁城","capital":true,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"北京","remark":"1421 年起为京师；紫禁城"}]},"应天府":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"明初都城，后为留都","capital":true,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"南京","remark":"明初都城，后为留都"}]},"西安":{"lng":108.94,"lat":34.34,"modern":"西安","remark":"陕西承宣布政使司治所，秦王藩府驻地，统驭西北九边军务","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"西安","remark":"陕西承宣布政使司治所，秦王藩府驻地，统驭西北九边军务"},{"k":"qing","from":1644,"to":1912,"modern":"西安","remark":"陕西省会及西安将军驻地，西北军政重镇"},{"k":"roc","from":1912,"to":1948,"modern":"西安","remark":"1936 年西安事变"}]},"云南府":{"lng":102.83,"lat":24.88,"modern":"昆明","remark":"云南承宣布政使司治所，黔国公沐氏世镇西南中枢","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"昆明","remark":"云南承宣布政使司治所，黔国公沐氏世镇西南中枢"},{"k":"qing","from":1644,"to":1912,"modern":"昆明","remark":"云贵总督驻地"}]},"嘉峪关":{"lng":98.29,"lat":39.77,"modern":"嘉峪关","remark":"长城西端","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"嘉峪关","remark":"长城西端"},{"k":"roc","from":1912,"to":1948,"modern":"嘉峪关","remark":""}]},"开封府":{"lng":114.31,"lat":34.8,"modern":"开封","remark":"河南布政司治所","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"开封","remark":"河南布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"开封","remark":"河南省会"}]},"南昌府":{"lng":115.89,"lat":28.68,"modern":"南昌","remark":"江西布政司治所","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"南昌","remark":"江西布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"南昌","remark":"江西省会"}]},"长沙府":{"lng":112.94,"lat":28.23,"modern":"长沙","remark":"湖广重镇","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"长沙","remark":"湖广重镇"},{"k":"qing","from":1644,"to":1912,"modern":"长沙","remark":"湖南省会"}]},"福州府":{"lng":119.3,"lat":26.08,"modern":"福州","remark":"福建布政司治所","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"福州","remark":"福建布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"福州","remark":"闽浙总督驻地"}]},"桂林府":{"lng":110.29,"lat":25.27,"modern":"桂林","remark":"广西布政司治所","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"桂林","remark":"广西布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"桂林","remark":"广西省会"}]},"贵阳府":{"lng":106.63,"lat":26.65,"modern":"贵阳","remark":"贵州布政司治所","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"贵阳","remark":"贵州布政司治所"},{"k":"qing","from":1644,"to":1912,"modern":"贵阳","remark":"贵州省会"}]},"沈阳":{"lng":123.43,"lat":41.8,"modern":"沈阳","remark":"1625 年努尔哈赤迁都于此，1634 年改称盛京，1636 年皇太极在此称帝改国号大清","capital":true,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"沈阳","remark":"1625 年努尔哈赤迁都于此，1634 年改称盛京，1636 年皇太极在此称帝改国号大清"}]},"大同":{"lng":113.3,"lat":40.08,"modern":"大同","remark":"九边大同镇","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"大同","remark":"九边大同镇"},{"k":"roc","from":1912,"to":1948,"modern":"大同","remark":""}]},"岳州府":{"lng":113.13,"lat":29.36,"modern":"岳阳","remark":"岳州府治巴陵","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"岳阳","remark":"岳州府治巴陵"},{"k":"qing","from":1644,"to":1912,"modern":"岳阳","remark":"岳州府；同治间重修岳阳楼"}]},"衡州府":{"lng":112.57,"lat":26.89,"modern":"衡阳","remark":"王夫之故里","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"衡阳","remark":"王夫之故里"},{"k":"qing","from":1644,"to":1912,"modern":"衡阳","remark":"衡州府治衡阳"}]},"永州府":{"lng":111.61,"lat":26.42,"modern":"永州","remark":"永州府治零陵","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"永州","remark":"永州府治零陵"},{"k":"qing","from":1644,"to":1912,"modern":"永州","remark":"永州府治零陵"}]},"池州府":{"lng":117.49,"lat":30.66,"modern":"池州","remark":"池州府治贵池","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"池州","remark":"池州府治贵池"},{"k":"qing","from":1644,"to":1912,"modern":"池州","remark":"池州府治贵池"}]},"湖州府":{"lng":120.09,"lat":30.89,"modern":"湖州","remark":"湖丝名甲天下","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"湖州","remark":"湖丝名甲天下"},{"k":"qing","from":1644,"to":1912,"modern":"湖州","remark":"湖州府治乌程"}]},"太平府":{"lng":118.5,"lat":31.57,"modern":"马鞍山·当涂","remark":"太平府治当涂","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"马鞍山·当涂","remark":"太平府治当涂"},{"k":"ming","from":1368,"to":1644,"modern":"崇左","remark":"广西左江边防重镇，下辖凭祥镇南关"},{"k":"qing","from":1644,"to":1912,"modern":"马鞍山·当涂","remark":"太平府治当涂"},{"k":"qing","from":1644,"to":1912,"modern":"崇左","remark":"左江道治所，中越边境边防重镇"}]},"赣州府":{"lng":114.94,"lat":25.83,"modern":"赣州","remark":"正德间王阳明巡抚南赣","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"赣州","remark":"正德间王阳明巡抚南赣"},{"k":"qing","from":1644,"to":1912,"modern":"赣州","remark":"赣州府治赣县"}]},"吉安府":{"lng":114.99,"lat":27.11,"modern":"吉安","remark":"解缙、杨士奇庐陵文脉","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"吉安","remark":"解缙、杨士奇庐陵文脉"},{"k":"qing","from":1644,"to":1912,"modern":"吉安","remark":"吉安府治庐陵"}]},"潮州府":{"lng":116.62,"lat":23.66,"modern":"潮州","remark":"潮州府治海阳","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"潮州","remark":"潮州府治海阳"},{"k":"qing","from":1644,"to":1912,"modern":"潮州","remark":"潮州府；咸丰间汕头开埠"}]},"惠州府":{"lng":114.42,"lat":23.11,"modern":"惠州","remark":"惠州府治归善","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"惠州","remark":"惠州府治归善"},{"k":"qing","from":1644,"to":1912,"modern":"惠州","remark":"惠州府治归善"}]},"柳州府":{"lng":109.42,"lat":24.33,"modern":"柳州","remark":"柳州府治马平","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"柳州","remark":"柳州府治马平"},{"k":"qing","from":1644,"to":1912,"modern":"柳州","remark":"柳州府治马平"}]},"赫图阿拉":{"lng":124.85,"lat":41.72,"modern":"抚顺·新宾","remark":"万历三十一年努尔哈赤筑城；1616 年建后金称汗","capital":true,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"抚顺·新宾","remark":"万历三十一年努尔哈赤筑城；1616 年建后金称汗"}]},"淮安府":{"lng":119.14,"lat":33.5,"modern":"淮安","remark":"明代漕运总督与总理河道驻地，九省通衢","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"淮安","remark":"明代漕运总督与总理河道驻地，九省通衢"},{"k":"qing","from":1644,"to":1912,"modern":"淮安","remark":"漕运总督与南河总督并驻，吴承恩、关天培故里"}]},"温州府":{"lng":120.66,"lat":28.01,"modern":"温州","remark":"浙南抗倭海防重镇，首辅张璁故里","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"温州","remark":"浙南抗倭海防重镇，首辅张璁故里"},{"k":"qing","from":1644,"to":1912,"modern":"温州","remark":"温处道治所，1876年《烟台条约》辟温州为通商口岸"}]},"金华府":{"lng":119.65,"lat":29.08,"modern":"金华","remark":"朱元璋改婺州为金华府，宋濂等浙东名儒辈出","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"金华","remark":"朱元璋改婺州为金华府，宋濂等浙东名儒辈出"},{"k":"qing","from":1644,"to":1912,"modern":"金华","remark":"浙中水陆枢纽，太平天国侍王李世贤曾筑侍王府于此"}]},"徽州府":{"lng":118.43,"lat":29.87,"modern":"黄山·歙县","remark":"一府六县徽商崛兴，“无徽不成镇”","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"黄山·歙县","remark":"一府六县徽商崛兴，“无徽不成镇”"},{"k":"qing","from":1644,"to":1912,"modern":"黄山·歙县","remark":"皖派朴学戴震故里，徽班进京孕育京剧"}]},"保宁府":{"lng":105.97,"lat":31.56,"modern":"南充·阆中","remark":"川北道治所，明末清初曾暂作四川巡抚驻地","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"南充·阆中","remark":"川北道治所，明末清初曾暂作四川巡抚驻地"},{"k":"qing","from":1644,"to":1912,"modern":"南充·阆中","remark":"顺治至康熙初四川巡抚、提督驻地，建川北贡院开科取士"}]},"叙州府":{"lng":104.64,"lat":28.77,"modern":"宜宾","remark":"控扼川南与乌蒙山区要冲","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"宜宾","remark":"控扼川南与乌蒙山区要冲"},{"k":"qing","from":1644,"to":1912,"modern":"宜宾","remark":"川南永宁道重镇，金沙江铜运与川茶集散大埠"}]},"广信府":{"lng":117.94,"lat":28.45,"modern":"上饶","remark":"控扼赣浙闽交界门户","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"上饶","remark":"控扼赣浙闽交界门户"},{"k":"qing","from":1644,"to":1912,"modern":"上饶","remark":"赣东北入浙闽门户，河口镇茶纸商贸繁盛"}]},"抚州府":{"lng":116.36,"lat":27.98,"modern":"抚州","remark":"汤显祖于临川玉茗堂著《牡丹亭》","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"抚州","remark":"汤显祖于临川玉茗堂著《牡丹亭》"},{"k":"qing","from":1644,"to":1912,"modern":"抚州","remark":"赣东粮赋与临川才子文教大府"}]},"袁州府":{"lng":114.39,"lat":27.8,"modern":"宜春","remark":"宋应星于袁州分宜教谕任上著《天工开物》","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"宜春","remark":"宋应星于袁州分宜教谕任上著《天工开物》"},{"k":"qing","from":1644,"to":1912,"modern":"宜春","remark":"赣西入湘咽喉，产夏布与宜春脱胎漆器"}]},"兴化府":{"lng":119.01,"lat":25.43,"modern":"莆田","remark":"戚继光林墩、平海卫大破倭寇收复府城","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"莆田","remark":"戚继光林墩、平海卫大破倭寇收复府城"},{"k":"qing","from":1644,"to":1912,"modern":"莆田","remark":"闽中沿海文教名府，湄洲妈祖信俗远播南洋与台湾"}]},"郧阳府":{"lng":110.78,"lat":32.65,"modern":"十堰","remark":"成化十二年置郧阳府及郧阳抚治，安辑荆襄流民","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"十堰","remark":"成化十二年置郧阳府及郧阳抚治，安辑荆襄流民"},{"k":"qing","from":1644,"to":1912,"modern":"十堰","remark":"控扼汉江上游川陕鄂交界咽喉，设郧阳总兵镇守"}]},"肇庆府":{"lng":112.47,"lat":23.05,"modern":"肇庆","remark":"两广总督常驻地，利玛窦入华首驻绘世界地图处","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"肇庆","remark":"两广总督常驻地，利玛窦入华首驻绘世界地图处"},{"k":"qing","from":1644,"to":1912,"modern":"肇庆","remark":"南明永历帝监国称帝之地，清初两广总督驻地"}]},"高州府":{"lng":110.85,"lat":21.92,"modern":"茂名·高州","remark":"粤西海防与政教中心","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"茂名·高州","remark":"粤西海防与政教中心"},{"k":"qing","from":1644,"to":1912,"modern":"茂名·高州","remark":"高雷阳道治所，粤西文教与军政首府"}]},"梧州府":{"lng":111.28,"lat":23.48,"modern":"梧州","remark":"成化六年置两广总督府于梧州，总镇两广军政","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"梧州","remark":"成化六年置两广总督府于梧州，总镇两广军政"},{"k":"qing","from":1644,"to":1912,"modern":"梧州","remark":"西江航运总汇，光绪二十三年辟梧州为通商口岸"}]},"平凉府":{"lng":106.67,"lat":35.54,"modern":"平凉","remark":"九边固原镇后方重镇，韩王藩邸所在","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"平凉","remark":"九边固原镇后方重镇，韩王藩邸所在"},{"k":"qing","from":1644,"to":1912,"modern":"平凉","remark":"甘省东路重镇，左宗棠西征平定陕甘回乱驻节于此"}]},"永昌府":{"lng":99.16,"lat":25.11,"modern":"保山","remark":"滇西军政中枢，邓子龙抗缅大捷驻地","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"保山","remark":"滇西军政中枢，邓子龙抗缅大捷驻地"},{"k":"qing","from":1644,"to":1912,"modern":"保山","remark":"迤西道重镇，滇缅商道咽喉"}]},"临安府":{"lng":102.83,"lat":23.62,"modern":"红河·建水","remark":"滇南首府，文风鼎盛号“文献名邦”","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"红河·建水","remark":"滇南首府，文风鼎盛号“文献名邦”"},{"k":"qing","from":1644,"to":1912,"modern":"红河·建水","remark":"滇南首府，个旧锡矿兴起与滇越铁路支线枢纽"}]},"青州府":{"lng":118.48,"lat":36.68,"modern":"潍坊·青州","remark":"明初为山东承宣布政使司治所，衡王藩封之地","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"潍坊·青州","remark":"明初为山东承宣布政使司治所，衡王藩封之地"},{"k":"qing","from":1644,"to":1912,"modern":"潍坊·青州","remark":"设青州副都统驻防满城，鲁中军政重镇"}]},"诸城":{"lng":119.4,"lat":35.99,"modern":"潍坊·诸城","remark":"青州府属大县，滨海农桑文教重镇","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"潍坊·诸城","remark":"青州府属大县，滨海农桑文教重镇"},{"k":"qing","from":1644,"to":1912,"modern":"潍坊·诸城","remark":"清代名相刘统勋、刘墉父子与金石学家刘喜海故里"}]},"广元":{"lng":105.84,"lat":32.44,"modern":"广元","remark":"川陕驿道金牛道入蜀首邑，控扼朝天关","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"广元","remark":"川陕驿道金牛道入蜀首邑，控扼朝天关"},{"k":"qing","from":1644,"to":1912,"modern":"广元","remark":"川北保宁府北门，入蜀咽喉重镇"},{"k":"roc","from":1912,"to":1948,"modern":"广元","remark":""}]},"衢州府":{"lng":118.87,"lat":28.97,"modern":"衢州","remark":"浙闽赣皖四省咽喉，正德元年敕修孔氏南宗家庙","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"衢州","remark":"浙闽赣皖四省咽喉，正德元年敕修孔氏南宗家庙"},{"k":"qing","from":1644,"to":1912,"modern":"衢州","remark":"金衢严道治所，闽浙赣皖四省边际军事重镇"}]},"处州府":{"lng":119.92,"lat":28.45,"modern":"丽水","remark":"开国诚意伯刘基故里，龙泉青瓷与庆元香菇产地","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"丽水","remark":"开国诚意伯刘基故里，龙泉青瓷与庆元香菇产地"},{"k":"qing","from":1644,"to":1912,"modern":"丽水","remark":"浙南山林矿冶与青田石雕、龙泉剑瓷名邦"}]},"达州":{"lng":107.5,"lat":31.21,"modern":"达州","remark":"正德中升达县为达州，控扼大巴山南麓","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"达州","remark":"正德中升达县为达州，控扼大巴山南麓"},{"k":"roc","from":1912,"to":1948,"modern":"达州","remark":""}]},"荆门州":{"lng":112.2,"lat":31.03,"modern":"荆门","remark":"承天府（钟祥）南屏，当阳玉泉寺重修弘法","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"荆门","remark":"承天府（钟祥）南屏，当阳玉泉寺重修弘法"},{"k":"qing","from":1644,"to":1912,"modern":"荆门","remark":"乾隆五十六年升荆门直隶州，领当阳、远安二县"}]},"韶州府":{"lng":113.6,"lat":24.81,"modern":"韶关","remark":"设粤北太平桥税关，沟通江西与珠江三角洲商道","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"韶关","remark":"设粤北太平桥税关，沟通江西与珠江三角洲商道"},{"k":"qing","from":1644,"to":1912,"modern":"韶关","remark":"粤北太平关榷税重地，南北商旅咽喉"}]},"雷州府":{"lng":110.08,"lat":20.91,"modern":"湛江·雷州","remark":"洪武元年置雷州府，粤西琼州海峡北岸要塞","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"湛江·雷州","remark":"洪武元年置雷州府，粤西琼州海峡北岸要塞"},{"k":"qing","from":1644,"to":1912,"modern":"湛江·雷州","remark":"高雷阳道重镇，1899年法军强租府境东海湾辟广州湾"}]},"廉州府":{"lng":109.2,"lat":21.66,"modern":"北海·合浦","remark":"设白龙城珠池采办南珠，环北部湾海防重镇","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"北海·合浦","remark":"设白龙城珠池采办南珠，环北部湾海防重镇"},{"k":"qing","from":1644,"to":1912,"modern":"北海·合浦","remark":"光绪二年《烟台条约》辟廉州府北海为通商口岸"}]},"庆阳府":{"lng":107.64,"lat":35.71,"modern":"庆阳","remark":"陕西东路边防重镇，庆王藩封初驻之地","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"庆阳","remark":"陕西东路边防重镇，庆王藩封初驻之地"},{"k":"qing","from":1644,"to":1912,"modern":"庆阳","remark":"陇东粮仓与边防要冲"}]},"登州府":{"lng":120.76,"lat":37.8,"modern":"烟台","remark":"洪武九年升登州府；洪武三十一年于芝罘设奇山守御千户所，筑狼烟墩台抗倭，烟台由此得名","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"烟台","remark":"洪武九年升登州府；洪武三十一年于芝罘设奇山守御千户所，筑狼烟墩台抗倭，烟台由此得名"},{"k":"qing","from":1644,"to":1912,"modern":"烟台","remark":"1861年烟台（芝罘）开埠，1876年于此签订中英《烟台条约》"}]},"延平府":{"lng":118.18,"lat":26.64,"modern":"南平","remark":"福建八府之一，辖南平、沙县、尤溪、永安、将乐等县，正统年间邓茂七起义于此","capital":false,"eras":[{"k":"ming","from":1368,"to":1644,"modern":"南平","remark":"福建八府之一，辖南平、沙县、尤溪、永安、将乐等县，正统年间邓茂七起义于此"},{"k":"qing","from":1644,"to":1912,"modern":"南平","remark":"福建省八府之一，附郭南平县，控扼闽江建溪、富屯溪水陆咽喉"}]},"京师":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"清都","capital":true,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"北京","remark":"清都"}]},"承德":{"lng":117.96,"lat":40.95,"modern":"承德","remark":"避暑山庄","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"承德","remark":"避暑山庄"},{"k":"roc","from":1912,"to":1948,"modern":"承德","remark":""}]},"天京":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"1853—1864 年太平天国都城；1864 年湘军攻破","capital":true,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"南京","remark":"1853—1864 年太平天国都城；1864 年湘军攻破"}]},"伊犁":{"lng":81.32,"lat":43.92,"modern":"伊宁","remark":"伊犁将军驻地（1762 年设）","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"伊宁","remark":"伊犁将军驻地（1762 年设）"},{"k":"roc","from":1912,"to":1948,"modern":"伊犁","remark":""}]},"迪化":{"lng":87.62,"lat":43.83,"modern":"乌鲁木齐","remark":"乾隆二十八年筑迪化城，光绪十年新疆建省定为省会","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"乌鲁木齐","remark":"乾隆二十八年筑迪化城，光绪十年新疆建省定为省会"},{"k":"roc","from":1912,"to":1948,"modern":"乌鲁木齐","remark":""}]},"拉萨":{"lng":91.11,"lat":29.65,"modern":"拉萨","remark":"1727 年设驻藏大臣","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"拉萨","remark":"1727 年设驻藏大臣"},{"k":"roc","from":1912,"to":1948,"modern":"拉萨","remark":""}]},"库伦":{"lng":106.92,"lat":47.92,"modern":"乌兰巴托（蒙古国）","remark":"库伦办事大臣","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"乌兰巴托（蒙古国）","remark":"库伦办事大臣"},{"k":"roc","from":1912,"to":1948,"modern":"乌兰巴托（外蒙古）","remark":"1946年承认外蒙古独立"}]},"吐鲁番":{"lng":89.19,"lat":42.95,"modern":"吐鲁番","remark":"乾隆间置吐鲁番厅","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"吐鲁番","remark":"乾隆间置吐鲁番厅"},{"k":"roc","from":1912,"to":1948,"modern":"吐鲁番","remark":""}]},"阿克苏":{"lng":80.26,"lat":41.17,"modern":"阿克苏","remark":"乾隆平大小和卓置阿克苏办事大臣，光绪置温宿府","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"阿克苏","remark":"乾隆平大小和卓置阿克苏办事大臣，光绪置温宿府"},{"k":"roc","from":1912,"to":1948,"modern":"阿克苏","remark":""}]},"山南":{"lng":91.77,"lat":29.24,"modern":"山南","remark":"清驻藏大臣巡查山南诸宗要地","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"山南","remark":"清驻藏大臣巡查山南诸宗要地"},{"k":"roc","from":1912,"to":1948,"modern":"山南","remark":""}]},"齐齐哈尔":{"lng":123.95,"lat":47.34,"modern":"齐齐哈尔","remark":"康熙三十八年黑龙江将军移驻齐齐哈尔城（卜奎），为黑龙江军政首府","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"齐齐哈尔","remark":"康熙三十八年黑龙江将军移驻齐齐哈尔城（卜奎），为黑龙江军政首府"},{"k":"roc","from":1912,"to":1948,"modern":"齐齐哈尔","remark":""}]},"上海":{"lng":121.48,"lat":31.23,"modern":"上海","remark":"道光二十三年开埠，设苏松太道（上海道），晚清近代工商业与外贸首埠","capital":false,"eras":[{"k":"qing","from":1644,"to":1912,"modern":"上海","remark":"道光二十三年开埠，设苏松太道（上海道），晚清近代工商业与外贸首埠"},{"k":"roc","from":1912,"to":1948,"modern":"上海","remark":"远东第一大都市"}]},"南京":{"lng":118.8,"lat":32.06,"modern":"南京","remark":"1912 年临时政府所在地；1927 年起为国民政府首都","capital":true,"eras":[{"k":"roc","from":1912,"to":1948,"modern":"南京","remark":"1912 年临时政府所在地；1927 年起为国民政府首都"}]},"北平":{"lng":116.4,"lat":39.9,"modern":"北京","remark":"北洋政府首都北京，1914 年改顺天府为京兆地方；1928 年国民政府改称北平","capital":true,"eras":[{"k":"roc","from":1912,"to":1948,"modern":"北京","remark":"北洋政府首都北京，1914 年改顺天府为京兆地方；1928 年国民政府改称北平"}]},"重庆":{"lng":106.55,"lat":29.56,"modern":"重庆","remark":"抗战时期国民政府所在地，1940 年定为陪都","capital":true,"eras":[{"k":"roc","from":1912,"to":1948,"modern":"重庆","remark":"抗战时期国民政府所在地，1940 年定为陪都"}]},"北京":{"lng":116.401,"lat":39.901,"modern":"北京","remark":"首都 · 直辖市","eras":[{"k":"prc","from":1949,"to":2026,"modern":"北京","remark":"首都 · 直辖市"}]},"天津":{"lng":117.201,"lat":39.131,"modern":"天津","remark":"直辖市","eras":[{"k":"prc","from":1949,"to":2026,"modern":"天津","remark":"直辖市"}]},"石家庄":{"lng":114.511,"lat":38.041,"modern":"石家庄","remark":"河北省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"石家庄","remark":"河北省会"}]},"呼和浩特":{"lng":111.751,"lat":40.841,"modern":"呼和浩特","remark":"内蒙古自治区首府","eras":[{"k":"prc","from":1949,"to":2026,"modern":"呼和浩特","remark":"内蒙古自治区首府"}]},"长春":{"lng":125.321,"lat":43.881,"modern":"长春","remark":"吉林省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"长春","remark":"吉林省会"}]},"哈尔滨":{"lng":126.631,"lat":45.801,"modern":"哈尔滨","remark":"黑龙江省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"哈尔滨","remark":"黑龙江省会"}]},"济南":{"lng":117.001,"lat":36.651,"modern":"济南","remark":"山东省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"济南","remark":"山东省会"}]},"郑州":{"lng":113.631,"lat":34.751,"modern":"郑州","remark":"河南省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"郑州","remark":"河南省会"}]},"武汉":{"lng":114.311,"lat":30.591,"modern":"武汉","remark":"湖北省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"武汉","remark":"湖北省会"}]},"南宁":{"lng":108.321,"lat":22.821,"modern":"南宁","remark":"广西壮族自治区首府","eras":[{"k":"prc","from":1949,"to":2026,"modern":"南宁","remark":"广西壮族自治区首府"}]},"海口":{"lng":110.351,"lat":20.021,"modern":"海口","remark":"海南省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"海口","remark":"海南省会"}]},"贵阳":{"lng":106.711,"lat":26.571,"modern":"贵阳","remark":"贵州省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"贵阳","remark":"贵州省会"}]},"昆明":{"lng":102.831,"lat":24.881,"modern":"昆明","remark":"云南省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"昆明","remark":"云南省会"}]},"兰州":{"lng":103.831,"lat":36.061,"modern":"兰州","remark":"甘肃省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"兰州","remark":"甘肃省会"}]},"西宁":{"lng":101.781,"lat":36.621,"modern":"西宁","remark":"青海省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"西宁","remark":"青海省会"}]},"银川":{"lng":106.231,"lat":38.491,"modern":"银川","remark":"宁夏回族自治区首府","eras":[{"k":"prc","from":1949,"to":2026,"modern":"银川","remark":"宁夏回族自治区首府"}]},"乌鲁木齐":{"lng":87.621,"lat":43.831,"modern":"乌鲁木齐","remark":"新疆维吾尔自治区首府","eras":[{"k":"prc","from":1949,"to":2026,"modern":"乌鲁木齐","remark":"新疆维吾尔自治区首府"}]},"台北":{"lng":121.521,"lat":25.051,"modern":"台北","remark":"台湾省会","eras":[{"k":"prc","from":1949,"to":2026,"modern":"台北","remark":"台湾省会"}]},"香港":{"lng":114.171,"lat":22.301,"modern":"香港","remark":"香港特别行政区 · 1997 年回归","eras":[{"k":"prc","from":1949,"to":2026,"modern":"香港","remark":"香港特别行政区 · 1997 年回归"}]},"澳门":{"lng":113.551,"lat":22.201,"modern":"澳门","remark":"澳门特别行政区 · 1999 年回归","eras":[{"k":"prc","from":1949,"to":2026,"modern":"澳门","remark":"澳门特别行政区 · 1999 年回归"}]},"深圳":{"lng":114.061,"lat":22.541,"modern":"深圳","remark":"1980 年设经济特区","eras":[{"k":"prc","from":1949,"to":2026,"modern":"深圳","remark":"1980 年设经济特区"}]},"珠海":{"lng":113.571,"lat":22.271,"modern":"珠海","remark":"1980 年设经济特区","eras":[{"k":"prc","from":1949,"to":2026,"modern":"珠海","remark":"1980 年设经济特区"}]},"汕头":{"lng":116.681,"lat":23.351,"modern":"汕头","remark":"1980 年设经济特区","eras":[{"k":"prc","from":1949,"to":2026,"modern":"汕头","remark":"1980 年设经济特区"}]},"厦门":{"lng":118.089,"lat":24.479,"modern":"厦门","remark":"1980 年设经济特区","eras":[{"k":"prc","from":1949,"to":2026,"modern":"厦门","remark":"1980 年设经济特区"}]},"青岛":{"lng":120.381,"lat":36.071,"modern":"青岛","remark":"沿海开放城市 · 计划单列市","eras":[{"k":"prc","from":1949,"to":2026,"modern":"青岛","remark":"沿海开放城市 · 计划单列市"}]},"大连":{"lng":121.611,"lat":38.911,"modern":"大连","remark":"沿海开放城市 · 计划单列市","eras":[{"k":"prc","from":1949,"to":2026,"modern":"大连","remark":"沿海开放城市 · 计划单列市"}]},"宁波":{"lng":121.551,"lat":29.871,"modern":"宁波","remark":"沿海开放城市 · 计划单列市","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宁波","remark":"沿海开放城市 · 计划单列市"}]},"伊宁":{"lng":81.321,"lat":43.921,"modern":"伊宁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"伊宁","remark":""}]},"台南":{"lng":120.211,"lat":23.001,"modern":"台南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"台南","remark":""}]},"黑河":{"lng":127.491,"lat":50.251,"modern":"黑河","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黑河","remark":""}]},"保定":{"lng":115.461,"lat":38.871,"modern":"保定","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"保定","remark":""}]},"开封":{"lng":114.311,"lat":34.801,"modern":"开封","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"开封","remark":""}]},"安庆":{"lng":117.061,"lat":30.541,"modern":"安庆","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"安庆","remark":""}]},"吉林":{"lng":126.551,"lat":43.841,"modern":"吉林","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"吉林","remark":""}]},"岳阳":{"lng":113.129,"lat":29.357,"modern":"岳阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"岳阳","remark":""}]},"常德":{"lng":111.698,"lat":29.032,"modern":"常德","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"常德","remark":""}]},"衡阳":{"lng":112.572,"lat":26.894,"modern":"衡阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"衡阳","remark":""}]},"宜昌":{"lng":111.286,"lat":30.692,"modern":"宜昌","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宜昌","remark":""}]},"马鞍山":{"lng":118.497,"lat":31.571,"modern":"马鞍山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"马鞍山","remark":""}]},"吉安":{"lng":114.993,"lat":27.114,"modern":"吉安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"吉安","remark":""}]},"三门峡":{"lng":111.17,"lat":34.78,"modern":"三门峡","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"三门峡","remark":""}]},"泰安":{"lng":117.12,"lat":36.19,"modern":"泰安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"泰安","remark":""}]},"商洛":{"lng":109.94,"lat":33.87,"modern":"商洛","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"商洛","remark":""}]},"绵阳":{"lng":105.09,"lat":31.1,"modern":"绵阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"绵阳","remark":""}]},"遵义":{"lng":106.93,"lat":27.72,"modern":"遵义","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"遵义","remark":""}]},"抚顺":{"lng":124.85,"lat":41.72,"modern":"抚顺","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"抚顺","remark":""}]},"济宁":{"lng":116.99,"lat":35.6,"modern":"济宁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"济宁","remark":""}]},"淮安":{"lng":119.14,"lat":33.5,"modern":"淮安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"淮安","remark":""}]},"黄山":{"lng":118.43,"lat":29.87,"modern":"黄山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黄山","remark":""}]},"南通":{"lng":120.89,"lat":31.98,"modern":"南通","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"南通","remark":""}]},"西昌":{"lng":102.26,"lat":27.89,"modern":"西昌","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"西昌","remark":""}]},"邵阳":{"lng":111.47,"lat":27.24,"modern":"邵阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"邵阳","remark":""}]},"怀化":{"lng":110.0,"lat":27.55,"modern":"怀化","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"怀化","remark":""}]},"韶关":{"lng":113.6,"lat":24.81,"modern":"韶关","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"韶关","remark":""}]},"肇庆":{"lng":112.47,"lat":23.05,"modern":"肇庆","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"肇庆","remark":""}]},"北海":{"lng":109.2,"lat":21.66,"modern":"北海","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"北海","remark":""}]},"阿拉善":{"lng":105.73,"lat":38.85,"modern":"阿拉善","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阿拉善","remark":""}]},"和田":{"lng":79.92,"lat":37.11,"modern":"和田","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"和田","remark":""}]},"潍坊":{"lng":118.48,"lat":36.68,"modern":"潍坊","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"潍坊","remark":""}]},"忻州":{"lng":112.96,"lat":39.07,"modern":"忻州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"忻州","remark":""}]},"吴忠":{"lng":106.28,"lat":38.09,"modern":"吴忠","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"吴忠","remark":""}]},"通化":{"lng":126.19,"lat":41.12,"modern":"通化","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"通化","remark":""}]},"崇左":{"lng":107.36,"lat":22.38,"modern":"崇左","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"崇左","remark":""}]},"眉山":{"lng":103.85,"lat":30.08,"modern":"眉山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"眉山","remark":""}]},"上饶":{"lng":117.94,"lat":28.45,"modern":"上饶","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"上饶","remark":""}]},"陇南":{"lng":104.92,"lat":33.4,"modern":"陇南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"陇南","remark":""}]},"嘉兴":{"lng":120.75,"lat":30.75,"modern":"嘉兴","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"嘉兴","remark":""}]},"金华":{"lng":119.65,"lat":29.08,"modern":"金华","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"金华","remark":""}]},"丽水":{"lng":119.92,"lat":28.45,"modern":"丽水","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"丽水","remark":""}]},"阜阳":{"lng":115.81,"lat":32.89,"modern":"阜阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阜阳","remark":""}]},"连云港":{"lng":119.18,"lat":34.59,"modern":"连云港","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"连云港","remark":""}]},"南充":{"lng":106.11,"lat":30.84,"modern":"南充","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"南充","remark":""}]},"宜宾":{"lng":104.64,"lat":28.77,"modern":"宜宾","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宜宾","remark":""}]},"乐山":{"lng":103.77,"lat":29.55,"modern":"乐山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"乐山","remark":""}]},"宜春":{"lng":114.39,"lat":27.8,"modern":"宜春","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宜春","remark":""}]},"莆田":{"lng":119.01,"lat":25.43,"modern":"莆田","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"莆田","remark":""}]},"十堰":{"lng":110.78,"lat":32.65,"modern":"十堰","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"十堰","remark":""}]},"湛江":{"lng":110.08,"lat":20.91,"modern":"湛江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"湛江","remark":""}]},"茂名":{"lng":110.85,"lat":21.92,"modern":"茂名","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"茂名","remark":""}]},"三亚":{"lng":109.18,"lat":18.36,"modern":"三亚","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"三亚","remark":""}]},"平凉":{"lng":106.67,"lat":35.54,"modern":"平凉","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"平凉","remark":""}]},"庆阳":{"lng":107.64,"lat":35.71,"modern":"庆阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"庆阳","remark":""}]},"保山":{"lng":99.16,"lat":25.11,"modern":"保山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"保山","remark":""}]},"红河":{"lng":102.83,"lat":23.62,"modern":"红河","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"红河","remark":""}]},"阿里":{"lng":80.4,"lat":31.15,"modern":"阿里","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阿里","remark":""}]},"秦皇岛":{"lng":119.751,"lat":39.981,"modern":"秦皇岛","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"秦皇岛","remark":""}]},"张家口":{"lng":115.061,"lat":40.611,"modern":"张家口","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"张家口","remark":""}]},"榆林":{"lng":109.731,"lat":38.281,"modern":"榆林","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"榆林","remark":""}]},"哈密":{"lng":93.511,"lat":42.821,"modern":"哈密","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"哈密","remark":""}]},"葫芦岛":{"lng":120.72,"lat":40.61,"modern":"葫芦岛","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"葫芦岛","remark":""}]},"锡林郭勒":{"lng":116.18,"lat":42.36,"modern":"锡林郭勒","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"锡林郭勒","remark":""}]},"日喀则":{"lng":88.021,"lat":28.901,"modern":"日喀则","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"日喀则","remark":""}]},"吉木萨尔":{"lng":89.181,"lat":44.001,"modern":"吉木萨尔","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"吉木萨尔","remark":""}]},"江门":{"lng":113.031,"lat":22.451,"modern":"江门","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"江门","remark":""}]},"绍兴":{"lng":120.581,"lat":30.001,"modern":"绍兴","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"绍兴","remark":""}]},"荆门":{"lng":112.2,"lat":31.03,"modern":"荆门","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"荆门","remark":""}]},"赤峰":{"lng":119.381,"lat":43.971,"modern":"赤峰","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"赤峰","remark":""}]},"天水":{"lng":105.721,"lat":34.581,"modern":"天水","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"天水","remark":""}]},"荆州":{"lng":112.241,"lat":30.331,"modern":"荆州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"荆州","remark":""}]},"定西":{"lng":103.861,"lat":35.381,"modern":"定西","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"定西","remark":""}]},"海东":{"lng":102.401,"lat":36.481,"modern":"海东","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"海东","remark":""}]},"牡丹江":{"lng":129.15,"lat":44.05,"modern":"牡丹江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"牡丹江","remark":""}]},"安阳":{"lng":114.391,"lat":36.101,"modern":"安阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"安阳","remark":""}]},"淮南":{"lng":116.781,"lat":32.581,"modern":"淮南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"淮南","remark":""}]},"驻马店":{"lng":114.361,"lat":33.001,"modern":"驻马店","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"驻马店","remark":""}]},"九江":{"lng":115.991,"lat":29.701,"modern":"九江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"九江","remark":""}]},"邢台":{"lng":114.501,"lat":37.071,"modern":"邢台","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"邢台","remark":""}]},"定州":{"lng":114.991,"lat":38.521,"modern":"定州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"定州","remark":""}]},"临夏":{"lng":103.211,"lat":35.601,"modern":"临夏","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"临夏","remark":""}]},"朝阳":{"lng":120.451,"lat":41.571,"modern":"朝阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"朝阳","remark":""}]},"若羌":{"lng":89.84,"lat":40.52,"modern":"若羌","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"若羌","remark":""}]},"临汾":{"lng":111.521,"lat":36.081,"modern":"临汾","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"临汾","remark":""}]},"曲靖":{"lng":103.801,"lat":25.491,"modern":"曲靖","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"曲靖","remark":""}]},"南平":{"lng":118.32,"lat":27.03,"modern":"南平","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"南平","remark":""}]},"南阳":{"lng":112.531,"lat":32.991,"modern":"南阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"南阳","remark":""}]},"喀什":{"lng":75.991,"lat":39.471,"modern":"喀什","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"喀什","remark":""}]},"轮台":{"lng":84.251,"lat":41.781,"modern":"轮台","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"轮台","remark":""}]},"巴彦淖尔":{"lng":107.401,"lat":40.751,"modern":"巴彦淖尔","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"巴彦淖尔","remark":""}]},"运城":{"lng":111.221,"lat":35.141,"modern":"运城","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"运城","remark":""}]},"包头":{"lng":109.841,"lat":40.661,"modern":"包头","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"包头","remark":""}]},"宝鸡":{"lng":107.381,"lat":34.461,"modern":"宝鸡","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宝鸡","remark":""}]},"周口":{"lng":114.881,"lat":33.781,"modern":"周口","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"周口","remark":""}]},"长治":{"lng":113.111,"lat":36.191,"modern":"长治","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"长治","remark":""}]},"烟台":{"lng":120.76,"lat":37.8,"modern":"烟台","remark":"中国首批十四个沿海开放城市之一，胶东半岛核心港口与海洋经济重镇","eras":[{"k":"prc","from":1949,"to":2026,"modern":"烟台","remark":"中国首批十四个沿海开放城市之一，胶东半岛核心港口与海洋经济重镇"}]},"龙岩":{"lng":117.02,"lat":25.08,"modern":"龙岩","remark":"著名革命老区与客家祖地、福建土楼世遗故里","eras":[{"k":"prc","from":1949,"to":2026,"modern":"龙岩","remark":"著名革命老区与客家祖地、福建土楼世遗故里"}]},"三明":{"lng":117.64,"lat":26.26,"modern":"三明","remark":"福建省新兴工业基地、客家祖地（宁化石壁）与绿色生态林城","eras":[{"k":"prc","from":1949,"to":2026,"modern":"三明","remark":"福建省新兴工业基地、客家祖地（宁化石壁）与绿色生态林城"}]},"唐山":{"lng":118.181,"lat":39.631,"modern":"唐山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"唐山","remark":""}]},"沧州":{"lng":116.841,"lat":38.301,"modern":"沧州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"沧州","remark":""}]},"廊坊":{"lng":116.701,"lat":39.521,"modern":"廊坊","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"廊坊","remark":""}]},"衡水":{"lng":115.671,"lat":37.741,"modern":"衡水","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"衡水","remark":""}]},"阳泉":{"lng":113.581,"lat":37.861,"modern":"阳泉","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阳泉","remark":""}]},"晋城":{"lng":112.851,"lat":35.491,"modern":"晋城","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"晋城","remark":""}]},"朔州":{"lng":112.431,"lat":39.331,"modern":"朔州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"朔州","remark":""}]},"晋中":{"lng":112.751,"lat":37.691,"modern":"晋中","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"晋中","remark":""}]},"吕梁":{"lng":111.141,"lat":37.521,"modern":"吕梁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"吕梁","remark":""}]},"乌海":{"lng":106.821,"lat":39.661,"modern":"乌海","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"乌海","remark":""}]},"通辽":{"lng":122.241,"lat":43.651,"modern":"通辽","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"通辽","remark":""}]},"鄂尔多斯":{"lng":109.781,"lat":39.611,"modern":"鄂尔多斯","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鄂尔多斯","remark":""}]},"呼伦贝尔":{"lng":119.761,"lat":49.211,"modern":"呼伦贝尔","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"呼伦贝尔","remark":""}]},"乌兰察布":{"lng":113.131,"lat":41.001,"modern":"乌兰察布","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"乌兰察布","remark":""}]},"兴安盟":{"lng":122.041,"lat":46.081,"modern":"兴安盟","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"兴安盟","remark":""}]},"鞍山":{"lng":122.991,"lat":41.111,"modern":"鞍山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鞍山","remark":""}]},"本溪":{"lng":123.771,"lat":41.301,"modern":"本溪","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"本溪","remark":""}]},"丹东":{"lng":124.221,"lat":40.131,"modern":"丹东","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"丹东","remark":""}]},"营口":{"lng":122.231,"lat":40.671,"modern":"营口","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"营口","remark":""}]},"阜新":{"lng":121.671,"lat":42.021,"modern":"阜新","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阜新","remark":""}]},"盘锦":{"lng":122.071,"lat":41.121,"modern":"盘锦","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"盘锦","remark":""}]},"铁岭":{"lng":123.841,"lat":42.291,"modern":"铁岭","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"铁岭","remark":""}]},"四平":{"lng":124.351,"lat":43.171,"modern":"四平","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"四平","remark":""}]},"辽源":{"lng":125.141,"lat":42.891,"modern":"辽源","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"辽源","remark":""}]},"白山":{"lng":126.421,"lat":41.941,"modern":"白山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"白山","remark":""}]},"松原":{"lng":124.821,"lat":45.141,"modern":"松原","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"松原","remark":""}]},"白城":{"lng":122.841,"lat":45.621,"modern":"白城","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"白城","remark":""}]},"延边":{"lng":129.511,"lat":42.891,"modern":"延边","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"延边","remark":""}]},"鸡西":{"lng":130.971,"lat":45.301,"modern":"鸡西","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鸡西","remark":""}]},"鹤岗":{"lng":130.291,"lat":47.351,"modern":"鹤岗","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鹤岗","remark":""}]},"双鸭山":{"lng":131.161,"lat":46.651,"modern":"双鸭山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"双鸭山","remark":""}]},"大庆":{"lng":125.101,"lat":46.591,"modern":"大庆","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"大庆","remark":""}]},"伊春":{"lng":128.841,"lat":47.731,"modern":"伊春","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"伊春","remark":""}]},"佳木斯":{"lng":130.321,"lat":46.801,"modern":"佳木斯","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"佳木斯","remark":""}]},"七台河":{"lng":131.001,"lat":45.771,"modern":"七台河","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"七台河","remark":""}]},"绥化":{"lng":126.971,"lat":46.651,"modern":"绥化","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"绥化","remark":""}]},"大兴安岭":{"lng":124.701,"lat":52.331,"modern":"大兴安岭","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"大兴安岭","remark":""}]},"常州":{"lng":119.971,"lat":31.811,"modern":"常州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"常州","remark":""}]},"镇江":{"lng":119.451,"lat":32.201,"modern":"镇江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"镇江","remark":""}]},"泰州":{"lng":119.921,"lat":32.461,"modern":"泰州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"泰州","remark":""}]},"宿迁":{"lng":118.281,"lat":33.961,"modern":"宿迁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宿迁","remark":""}]},"舟山":{"lng":122.211,"lat":29.991,"modern":"舟山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"舟山","remark":""}]},"台州":{"lng":121.421,"lat":28.661,"modern":"台州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"台州","remark":""}]},"芜湖":{"lng":118.381,"lat":31.331,"modern":"芜湖","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"芜湖","remark":""}]},"蚌埠":{"lng":117.391,"lat":32.921,"modern":"蚌埠","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"蚌埠","remark":""}]},"淮北":{"lng":116.801,"lat":33.961,"modern":"淮北","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"淮北","remark":""}]},"铜陵":{"lng":117.811,"lat":30.951,"modern":"铜陵","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"铜陵","remark":""}]},"六安":{"lng":116.521,"lat":31.741,"modern":"六安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"六安","remark":""}]},"宁德":{"lng":119.551,"lat":26.671,"modern":"宁德","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"宁德","remark":""}]},"萍乡":{"lng":113.851,"lat":27.621,"modern":"萍乡","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"萍乡","remark":""}]},"新余":{"lng":114.921,"lat":27.821,"modern":"新余","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"新余","remark":""}]},"鹰潭":{"lng":117.071,"lat":28.261,"modern":"鹰潭","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鹰潭","remark":""}]},"淄博":{"lng":118.051,"lat":36.811,"modern":"淄博","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"淄博","remark":""}]},"枣庄":{"lng":117.321,"lat":34.811,"modern":"枣庄","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"枣庄","remark":""}]},"东营":{"lng":118.671,"lat":37.431,"modern":"东营","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"东营","remark":""}]},"威海":{"lng":122.121,"lat":37.511,"modern":"威海","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"威海","remark":""}]},"日照":{"lng":119.531,"lat":35.421,"modern":"日照","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"日照","remark":""}]},"临沂":{"lng":118.361,"lat":35.101,"modern":"临沂","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"临沂","remark":""}]},"德州":{"lng":116.361,"lat":37.441,"modern":"德州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"德州","remark":""}]},"聊城":{"lng":115.991,"lat":36.461,"modern":"聊城","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"聊城","remark":""}]},"滨州":{"lng":117.971,"lat":37.381,"modern":"滨州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"滨州","remark":""}]},"菏泽":{"lng":115.481,"lat":35.231,"modern":"菏泽","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"菏泽","remark":""}]},"平顶山":{"lng":113.191,"lat":33.771,"modern":"平顶山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"平顶山","remark":""}]},"鹤壁":{"lng":114.301,"lat":35.751,"modern":"鹤壁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"鹤壁","remark":""}]},"新乡":{"lng":113.931,"lat":35.301,"modern":"新乡","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"新乡","remark":""}]},"焦作":{"lng":113.241,"lat":35.221,"modern":"焦作","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"焦作","remark":""}]},"漯河":{"lng":114.021,"lat":33.581,"modern":"漯河","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"漯河","remark":""}]},"信阳":{"lng":114.091,"lat":32.151,"modern":"信阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"信阳","remark":""}]},"济源":{"lng":112.601,"lat":35.071,"modern":"济源","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"济源","remark":""}]},"黄石":{"lng":115.041,"lat":30.201,"modern":"黄石","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黄石","remark":""}]},"孝感":{"lng":113.921,"lat":30.921,"modern":"孝感","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"孝感","remark":""}]},"黄冈":{"lng":114.871,"lat":30.451,"modern":"黄冈","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黄冈","remark":""}]},"咸宁":{"lng":114.321,"lat":29.841,"modern":"咸宁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"咸宁","remark":""}]},"恩施":{"lng":109.491,"lat":30.271,"modern":"恩施","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"恩施","remark":""}]},"株洲":{"lng":113.131,"lat":27.831,"modern":"株洲","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"株洲","remark":""}]},"湘潭":{"lng":112.941,"lat":27.831,"modern":"湘潭","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"湘潭","remark":""}]},"张家界":{"lng":110.481,"lat":29.121,"modern":"张家界","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"张家界","remark":""}]},"益阳":{"lng":112.361,"lat":28.551,"modern":"益阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"益阳","remark":""}]},"娄底":{"lng":112.001,"lat":27.701,"modern":"娄底","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"娄底","remark":""}]},"湘西":{"lng":109.741,"lat":28.311,"modern":"湘西","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"湘西","remark":""}]},"佛山":{"lng":113.121,"lat":23.021,"modern":"佛山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"佛山","remark":""}]},"梅州":{"lng":116.121,"lat":24.291,"modern":"梅州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"梅州","remark":""}]},"汕尾":{"lng":115.381,"lat":22.791,"modern":"汕尾","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"汕尾","remark":""}]},"河源":{"lng":114.701,"lat":23.741,"modern":"河源","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"河源","remark":""}]},"阳江":{"lng":111.981,"lat":21.861,"modern":"阳江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阳江","remark":""}]},"清远":{"lng":113.061,"lat":23.681,"modern":"清远","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"清远","remark":""}]},"东莞":{"lng":113.751,"lat":23.021,"modern":"东莞","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"东莞","remark":""}]},"揭阳":{"lng":116.371,"lat":23.551,"modern":"揭阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"揭阳","remark":""}]},"云浮":{"lng":112.041,"lat":22.921,"modern":"云浮","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"云浮","remark":""}]},"防城港":{"lng":108.351,"lat":21.691,"modern":"防城港","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"防城港","remark":""}]},"钦州":{"lng":108.651,"lat":21.981,"modern":"钦州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"钦州","remark":""}]},"贵港":{"lng":109.601,"lat":23.111,"modern":"贵港","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"贵港","remark":""}]},"玉林":{"lng":110.181,"lat":22.651,"modern":"玉林","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"玉林","remark":""}]},"百色":{"lng":106.621,"lat":23.901,"modern":"百色","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"百色","remark":""}]},"贺州":{"lng":111.551,"lat":24.401,"modern":"贺州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"贺州","remark":""}]},"河池":{"lng":108.091,"lat":24.691,"modern":"河池","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"河池","remark":""}]},"来宾":{"lng":109.221,"lat":23.751,"modern":"来宾","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"来宾","remark":""}]},"三沙":{"lng":112.331,"lat":16.831,"modern":"三沙","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"三沙","remark":""}]},"自贡":{"lng":104.771,"lat":29.341,"modern":"自贡","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"自贡","remark":""}]},"攀枝花":{"lng":101.721,"lat":26.581,"modern":"攀枝花","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"攀枝花","remark":""}]},"德阳":{"lng":104.401,"lat":31.131,"modern":"德阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"德阳","remark":""}]},"遂宁":{"lng":105.591,"lat":30.531,"modern":"遂宁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"遂宁","remark":""}]},"内江":{"lng":105.061,"lat":29.581,"modern":"内江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"内江","remark":""}]},"广安":{"lng":106.631,"lat":30.461,"modern":"广安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"广安","remark":""}]},"雅安":{"lng":103.041,"lat":30.011,"modern":"雅安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"雅安","remark":""}]},"巴中":{"lng":106.741,"lat":31.871,"modern":"巴中","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"巴中","remark":""}]},"资阳":{"lng":104.631,"lat":30.131,"modern":"资阳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"资阳","remark":""}]},"阿坝":{"lng":102.221,"lat":31.901,"modern":"阿坝","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阿坝","remark":""}]},"甘孜":{"lng":101.961,"lat":30.051,"modern":"甘孜","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"甘孜","remark":""}]},"凉山":{"lng":102.521,"lat":27.951,"modern":"凉山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"凉山","remark":""}]},"六盘水":{"lng":104.831,"lat":26.591,"modern":"六盘水","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"六盘水","remark":""}]},"安顺":{"lng":105.951,"lat":26.251,"modern":"安顺","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"安顺","remark":""}]},"毕节":{"lng":105.291,"lat":27.301,"modern":"毕节","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"毕节","remark":""}]},"铜仁":{"lng":109.191,"lat":27.731,"modern":"铜仁","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"铜仁","remark":""}]},"黔西南":{"lng":104.901,"lat":25.091,"modern":"黔西南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黔西南","remark":""}]},"黔东南":{"lng":107.981,"lat":26.581,"modern":"黔东南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黔东南","remark":""}]},"黔南":{"lng":107.521,"lat":26.261,"modern":"黔南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黔南","remark":""}]},"玉溪":{"lng":102.551,"lat":24.351,"modern":"玉溪","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"玉溪","remark":""}]},"昭通":{"lng":103.721,"lat":27.341,"modern":"昭通","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"昭通","remark":""}]},"丽江":{"lng":100.231,"lat":26.861,"modern":"丽江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"丽江","remark":""}]},"普洱":{"lng":100.971,"lat":22.831,"modern":"普洱","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"普洱","remark":""}]},"临沧":{"lng":100.091,"lat":23.881,"modern":"临沧","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"临沧","remark":""}]},"楚雄":{"lng":101.531,"lat":25.051,"modern":"楚雄","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"楚雄","remark":""}]},"文山":{"lng":104.221,"lat":23.401,"modern":"文山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"文山","remark":""}]},"西双版纳":{"lng":100.801,"lat":22.011,"modern":"西双版纳","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"西双版纳","remark":""}]},"德宏":{"lng":98.581,"lat":24.431,"modern":"德宏","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"德宏","remark":""}]},"怒江":{"lng":98.861,"lat":25.851,"modern":"怒江","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"怒江","remark":""}]},"迪庆":{"lng":99.701,"lat":27.821,"modern":"迪庆","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"迪庆","remark":""}]},"昌都":{"lng":97.171,"lat":31.141,"modern":"昌都","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"昌都","remark":""}]},"林芝":{"lng":94.361,"lat":29.651,"modern":"林芝","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"林芝","remark":""}]},"那曲":{"lng":92.051,"lat":31.481,"modern":"那曲","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"那曲","remark":""}]},"铜川":{"lng":108.951,"lat":34.901,"modern":"铜川","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"铜川","remark":""}]},"渭南":{"lng":109.511,"lat":34.501,"modern":"渭南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"渭南","remark":""}]},"延安":{"lng":109.491,"lat":36.591,"modern":"延安","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"延安","remark":""}]},"安康":{"lng":109.031,"lat":32.691,"modern":"安康","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"安康","remark":""}]},"金昌":{"lng":102.191,"lat":38.521,"modern":"金昌","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"金昌","remark":""}]},"白银":{"lng":104.141,"lat":36.551,"modern":"白银","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"白银","remark":""}]},"甘南":{"lng":102.911,"lat":34.981,"modern":"甘南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"甘南","remark":""}]},"海北":{"lng":100.901,"lat":36.961,"modern":"海北","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"海北","remark":""}]},"黄南":{"lng":102.021,"lat":35.521,"modern":"黄南","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"黄南","remark":""}]},"海南州":{"lng":100.621,"lat":36.281,"modern":"海南州","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"海南州","remark":""}]},"果洛":{"lng":100.241,"lat":34.471,"modern":"果洛","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"果洛","remark":""}]},"玉树":{"lng":97.011,"lat":33.001,"modern":"玉树","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"玉树","remark":""}]},"海西":{"lng":97.371,"lat":37.381,"modern":"海西","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"海西","remark":""}]},"石嘴山":{"lng":106.381,"lat":39.021,"modern":"石嘴山","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"石嘴山","remark":""}]},"固原":{"lng":106.241,"lat":36.021,"modern":"固原","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"固原","remark":""}]},"中卫":{"lng":105.201,"lat":37.501,"modern":"中卫","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"中卫","remark":""}]},"克拉玛依":{"lng":84.891,"lat":45.581,"modern":"克拉玛依","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"克拉玛依","remark":""}]},"昌吉":{"lng":87.311,"lat":44.011,"modern":"昌吉","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"昌吉","remark":""}]},"博尔塔拉":{"lng":82.071,"lat":44.901,"modern":"博尔塔拉","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"博尔塔拉","remark":""}]},"巴音郭楞":{"lng":86.151,"lat":41.761,"modern":"巴音郭楞","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"巴音郭楞","remark":""}]},"克孜勒苏":{"lng":76.171,"lat":39.721,"modern":"克孜勒苏","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"克孜勒苏","remark":""}]},"塔城":{"lng":82.991,"lat":46.751,"modern":"塔城","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"塔城","remark":""}]},"阿勒泰":{"lng":88.141,"lat":47.851,"modern":"阿勒泰","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"阿勒泰","remark":""}]},"高雄":{"lng":120.301,"lat":22.631,"modern":"高雄","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"高雄","remark":""}]},"台中":{"lng":120.671,"lat":24.151,"modern":"台中","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"台中","remark":""}]},"新竹":{"lng":120.971,"lat":24.801,"modern":"新竹","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"新竹","remark":""}]},"基隆":{"lng":121.741,"lat":25.131,"modern":"基隆","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"基隆","remark":""}]},"嘉义":{"lng":120.451,"lat":23.481,"modern":"嘉义","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"嘉义","remark":""}]},"花莲":{"lng":121.601,"lat":23.991,"modern":"花莲","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"花莲","remark":""}]},"台东":{"lng":121.141,"lat":22.761,"modern":"台东","remark":"","eras":[{"k":"prc","from":1949,"to":2026,"modern":"台东","remark":""}]}},"landmarks":[{"n":"黄 河","c":[108.35,40.78],"k":"trunk","r":4},{"n":"长 江","c":[107.65,30.15],"k":"trunk","r":-24},{"n":"长 江","c":[117.15,30.58],"k":"trunk","r":-22},{"n":"淮 水","c":[116.05,32.52],"k":"trunk","r":-8},{"n":"渭 水","c":[107.55,34.34],"k":"river","r":-5},{"n":"汉 水","c":[111.15,32.58],"k":"river","r":22},{"n":"汾 水","c":[111.82,36.75],"k":"river","r":-62},{"n":"珠 江","c":[111.15,23.42],"k":"river","r":10},{"n":"湘 水","c":[112.78,27.35],"k":"river","r":-72},{"n":"赣 江","c":[115.25,27.55],"k":"river","r":-65},{"n":"辽 河","c":[122.75,41.85],"k":"river","r":-58},{"n":"松花江","c":[128.15,46.12],"k":"river","r":-15},{"n":"黑龙江","c":[127.15,50.85],"k":"river","r":38},{"n":"塔里木河","c":[83.65,41.08],"k":"river","r":-5},{"n":"伊犁河","c":[79.25,43.92],"k":"river","r":-8},{"n":"弱 水","c":[100.35,40.55],"k":"river","r":-65},{"n":"雅鲁藏布江","c":[90.25,29.28],"k":"river","r":-4},{"n":"洞庭","c":[112.78,29.15],"k":"lake","r":0},{"n":"彭蠡·鄱阳","c":[116.32,29.18],"k":"lake","r":0},{"n":"太湖","c":[120.22,31.22],"k":"lake","r":0},{"n":"巢湖","c":[117.58,31.56],"k":"lake","r":0},{"n":"青海","c":[100.18,36.88],"k":"lake","r":0},{"n":"滇池","c":[102.68,24.82],"k":"lake","r":0},{"n":"北海（贝加尔）","c":[107.85,53.45],"k":"lake","r":-48},{"n":"蒲昌海·罗布泊","c":[90.48,40.08],"k":"lake","r":0},{"n":"博斯腾湖","c":[87.05,41.97],"k":"lake","r":0},{"n":"热海（伊塞克）","c":[77.22,42.39],"k":"lake","r":0},{"n":"夷播海（巴尔喀什）","c":[75.95,46.05],"k":"lake","r":-18},{"n":"斋桑泊","c":[83.75,48.05],"k":"lake","r":-20},{"n":"居延泽","c":[101.25,42.27],"k":"lake","r":0},{"n":"河水（禹贡故道）","c":[115.65,37.35],"k":"trunk","r":-48},{"n":"黄 河（王景故道）","c":[116.55,36.62],"k":"trunk","r":-26},{"n":"黄 河（北宋北流）","c":[116.05,37.55],"k":"trunk","r":-50},{"n":"黄 河（夺淮故道）","c":[117.55,34.18],"k":"trunk","r":22},{"n":"黄 河","c":[116.35,36.28],"k":"trunk","r":-28},{"n":"济 水","c":[117.35,36.85],"k":"river","r":-25},{"n":"大清河","c":[117.35,36.85],"k":"river","r":-25},{"n":"洪泽","c":[118.52,33.32],"k":"lake","r":0},{"n":"巨野泽","c":[116.08,35.62],"k":"lake","r":0},{"n":"梁山泊","c":[116.08,35.62],"k":"lake","r":0},{"n":"云梦泽","c":[112.98,30.18],"k":"lake","r":0},{"n":"秦岭","c":[107.4,33.62],"k":"range","r":-2},{"n":"大巴山","c":[109.6,31.75],"k":"range","r":14},{"n":"太行山","c":[113.4,35.95],"k":"range","r":-62},{"n":"燕山","c":[119,40.55],"k":"range","r":-4},{"n":"阴山","c":[109.3,41.3],"k":"range","r":0},{"n":"贺兰山","c":[105.72,38.85],"k":"range","r":-78},{"n":"祁连山","c":[97.9,38.55],"k":"range","r":16},{"n":"天山","c":[80.5,42.3],"k":"range","r":-4},{"n":"昆仑山","c":[86.5,36.1],"k":"range","r":0},{"n":"南岭","c":[112.4,25.15],"k":"range","r":-2},{"n":"武夷山","c":[117.95,27.8],"k":"range","r":-42},{"n":"大兴安岭","c":[121.2,47.5],"k":"range","r":-72},{"n":"长白山","c":[128.05,41.92],"k":"range","r":-36},{"n":"岷山","c":[103.52,32.85],"k":"range","r":-52},{"n":"大别山","c":[115.45,31.15],"k":"range","r":24},{"n":"陇山","c":[106.28,35.55],"k":"range","r":66},{"n":"巫山","c":[109.95,30.85],"k":"range","r":62},{"n":"葱岭","c":[73.9,38.6],"k":"range","r":-76},{"n":"燕然山","c":[100.3,47.3],"k":"range","r":-18},{"n":"大 漠","c":[106.5,43.9],"k":"desert","r":-6},{"n":"鸭绿江","c":[126.35,41.48],"k":"river","r":-34},{"n":"大同江","c":[125.85,39.02],"k":"river","r":-36},{"n":"大渡河","c":[102.62,29.28],"k":"river","r":-8},{"n":"金沙江","c":[102.65,26.75],"k":"river","r":-45},{"n":"澜沧江","c":[99.28,25.25],"k":"river","r":76},{"n":"怒江","c":[98.85,26.55],"k":"river","r":78},{"n":"渤海","c":[119.9,38.6],"k":"sea","r":0},{"n":"黄海","c":[123.6,35.0],"k":"sea","r":0},{"n":"东海","c":[126.0,27.8],"k":"sea","r":0},{"n":"南海","c":[112.5,15.0],"k":"sea","r":0},{"n":"日本海","c":[135.5,40.5],"k":"sea","r":0}],"rivers":[{"n":"沱沱河","rank":1,"segs":[[[90.79,34.3],[91.81,34.26],[91.98,34.12],[92.22,34.23],[92.59,34.18],[92.72,34.05],[92.99,34.06]]]},{"n":"南盘江","rank":2,"segs":[[[103.92,25.88],[103.81,25.61],[103.89,25.24],[103.76,25.06],[103.43,24.89],[103.34,24.98],[103.12,24.95],[103.12,24.76],[102.98,24.6],[102.99,24.49],[103.06,24.46],[102.99,24.33],[103.06,23.93],[103.11,23.71],[103.18,23.66],[103.53,23.76],[103.5,23.98],[103.7,24.08],[103.88,24.31],[104.29,24.44],[104.46,24.61],[104.65,24.49],[104.93,24.66],[105.11,24.87],[105.94,24.49],[106.12,24.68],[106.07,24.81],[106.88,25.08]]]},{"n":"怒江","rank":2,"segs":[[[91.52,31.94],[91.55,31.76],[91.74,31.65],[91.81,31.38],[92.01,31.4],[92.09,31.26],[92.26,31.27],[92.34,31.43],[92.88,31.53],[94.49,31.43],[94.6,31.37],[94.5,31.19],[94.68,31.02],[95.24,31.11],[95.44,31.03],[95.59,30.84],[95.85,30.91],[96.24,30.78],[96.36,30.7],[96.53,30.3],[96.59,30.32]],[[96.6,30.45],[96.7,30.43],[96.72,30.28],[97.25,30.06],[97.58,29.45],[97.9,29.28],[98.1,28.86],[98.34,28.65],[98.49,28.05],[98.69,27.87],[98.66,27.67],[98.82,27.45],[98.89,26.33],[98.82,24.94],[99.03,24.51],[98.95,24.27],[99.1,24.12],[98.37,23.79],[98.61,23.43],[98.56,23.24],[98.67,23.19],[98.67,23.05],[98.38,22.99],[98.5,22.85],[98.45,22.73],[98.6,22.65],[98.44,22.52],[98.56,22.21],[98.48,22.01],[98.68,21.75],[98.45,21.56],[98.55,21.27],[98.46,21.19],[98.69,20.71],[98.39,20.61]]]},{"n":"通天河","rank":1,"segs":[[[92.99,34.1],[93.13,34.23],[93.75,34.23],[94.07,34.56],[94.26,34.58],[94.56,34.76],[94.97,34.66],[95.07,34.51],[95.34,34.46],[95.56,34.29],[95.57,34.19],[95.99,33.78],[96.22,33.72],[96.23,33.64],[96.4,33.67],[96.47,33.53],[96.7,33.45],[96.71,33.31],[96.83,33.19],[97.01,33.22],[97.02,33.08],[97.36,32.76],[97.43,32.55],[98.21,32.2],[98.45,31.81],[98.42,31.63],[98.53,31.5]]]},{"n":"红水河","rank":2,"segs":[[[106.97,25.24],[107.03,25.03],[107.31,24.82],[107.34,24.59],[107.52,24.28],[107.6,24.28],[107.61,24.16],[107.48,24.05],[107.51,23.93],[107.68,23.89],[107.85,23.62],[108.15,23.75],[108.39,23.96],[108.86,23.73],[108.83,23.62],[108.92,23.52],[109.15,23.62],[109.32,23.58],[109.43,23.73],[109.51,23.66]]]},{"n":"浔江","rank":2,"segs":[[[110.09,23.41],[110.24,23.59],[110.55,23.43],[110.79,23.46],[110.9,23.35],[111.3,23.46]]]},{"n":"金沙江","rank":1,"segs":[[[98.54,31.69],[98.88,31.34],[98.76,31.21],[98.62,31.29],[98.57,31.14],[98.93,30.69],[98.87,30.61],[99.02,29.86],[98.94,29.58],[99.06,29.14],[99.11,28.35],[99.35,28.03]],[[99.4,28.12],[99.44,27.74],[99.65,27.3],[99.95,27.0],[99.97,26.85],[100.06,26.92],[100.06,27.13],[100.24,27.32],[100.18,27.47],[100.29,27.79],[100.41,27.8],[100.54,27.21],[100.41,27.12],[100.48,27.05],[100.36,26.71],[100.42,26.14],[100.88,26.07],[101.1,26.25],[101.39,26.29],[101.49,26.49],[101.78,26.5],[101.92,26.3],[101.79,25.87],[101.98,25.87],[102.21,26.11],[102.53,26.26],[102.64,26.09],[102.95,26.24],[103.02,26.43],[102.85,26.79],[102.83,27.16],[102.89,27.29],[103.06,27.27],[103.39,27.62],[103.5,27.84],[103.37,27.9],[103.38,27.99],[103.5,28.1],[103.65,28.07],[103.81,28.18],[103.71,28.38],[103.77,28.52]]]},{"n":"长江","rank":1,"segs":[[[112.78,29.74],[112.89,29.79],[112.94,29.68],[113.02,29.76],[112.9,29.61],[112.92,29.47],[113.12,29.42]],[[103.85,28.67],[104.46,28.63],[104.6,28.77],[104.92,28.77],[104.99,28.83],[105.12,28.69],[105.56,28.94],[105.88,28.81],[105.81,28.93],[105.87,29.02],[106.13,29.06],[106.15,29.2],[106.51,29.38],[106.59,29.59],[106.83,29.55],[107.06,29.78],[107.17,29.64],[107.39,29.68],[107.47,29.85],[107.73,29.85],[108.01,30.25],[108.22,30.4],[108.41,30.78],[108.63,30.9],[109.95,31.02],[110.65,30.94],[111.25,30.69],[111.54,30.19],[111.79,30.35],[111.99,30.2],[112.23,30.21],[112.18,29.99],[112.4,29.88],[112.34,29.61],[112.55,29.73],[112.58,29.58],[112.62,29.69],[112.76,29.6]],[[119.61,32.2],[118.76,32.18],[118.41,31.7],[118.29,31.28],[117.97,31.2],[117.9,31.04],[117.73,31.07],[117.63,30.74],[117.15,30.6],[117.12,30.43],[116.79,30.33],[116.81,30.17],[116.7,29.99],[116.15,29.67],[115.76,29.6],[115.56,29.73],[115.31,29.74],[115.03,30.08],[114.9,30.11],[114.87,30.24],[114.64,30.31],[114.65,30.48],[114.4,30.43],[114.22,30.55],[114.08,30.44]],[[116.2,29.75],[116.21,29.78]],[[113.13,29.46],[113.66,29.95],[113.79,29.92],[114.06,30.08],[113.85,30.22],[113.96,30.28],[114.04,30.22],[114.29,30.57]]]},{"n":"辽河","rank":2,"segs":[[[123.55,43.48],[123.63,43.36],[123.51,43.03],[123.58,42.91],[123.54,42.66],[123.87,42.33],[123.35,42.08],[123.21,42.11],[122.91,41.98],[122.63,41.58],[122.57,41.22],[122.32,41.08],[122.33,40.89],[122.02,40.69],[122.17,40.56],[122.06,40.57]]]},{"n":"汉水","rank":2,"segs":[[[111.48,32.57],[110.99,32.74]],[[106.4,33.07],[106.86,33.14],[107.07,33.0],[107.53,33.21],[107.78,33.14],[107.89,33.22],[107.96,33.05],[108.27,32.97],[108.23,32.79],[108.43,32.66],[108.44,32.53],[108.61,32.4],[108.75,32.46],[108.77,32.56],[108.84,32.5],[109.12,32.69],[109.29,32.65],[109.39,32.77],[109.73,32.84]],[[109.74,32.93],[110.27,32.78],[110.4,32.85],[110.71,32.78],[110.75,32.84],[110.99,32.78],[111.0,32.7]],[[111.48,32.57],[111.64,32.42],[111.64,32.31],[111.83,32.05],[112.19,31.98],[112.17,31.75],[112.36,31.63],[112.44,31.48],[112.38,31.25],[112.55,31.13],[112.56,30.99],[112.48,30.95],[112.55,30.76],[112.65,30.7],[112.56,30.54],[112.68,30.5],[112.64,30.39],[112.72,30.43],[112.82,30.33],[112.87,30.4],[113.07,30.26],[113.42,30.21],[113.6,30.4],[113.78,30.38],[113.89,30.48],[113.98,30.38],[114.24,30.35]]]},{"n":"赣江","rank":2,"segs":[[[115.98,29.28],[116.2,29.75]],[[114.41,24.71],[114.77,24.9],[114.73,25.1],[114.9,25.15],[114.86,25.34],[115.09,25.85],[114.9,25.88],[114.88,26.31],[114.63,26.56],[114.79,26.78],[114.95,26.82],[114.99,27.01],[114.91,27.11],[115.05,27.23],[114.99,27.45],[115.26,27.7],[115.41,28.06],[115.8,28.28],[115.72,28.57],[115.95,28.97],[115.89,29.28]]]},{"n":"塔里木河","rank":2,"segs":[[[80.89,40.47],[81.3,40.53],[81.47,40.7],[81.77,40.72],[82.66,41.03],[82.99,40.9],[83.35,40.98],[83.86,40.94],[84.01,41.09],[84.32,41.19],[84.94,41.13],[85.5,40.92],[85.96,41.05],[86.51,40.99],[86.56,41.04],[86.31,41.17],[86.38,41.24],[85.89,41.34],[85.75,41.48],[85.75,41.61],[86.21,41.79],[86.48,41.71],[86.72,41.77]]]},{"n":"松花江","rank":2,"segs":[[[132.52,47.71],[132.37,47.51],[131.97,47.23],[130.82,47.16],[130.5,46.96],[130.44,46.83],[130.27,46.78]],[[124.67,45.45],[124.86,45.43],[124.92,45.52],[125.04,45.47],[125.08,45.36],[125.84,45.47],[126.02,45.67],[126.59,45.73],[126.98,45.99],[127.38,45.88],[127.51,45.89],[127.57,46.0],[127.84,45.87],[128.36,45.93],[128.59,45.84],[128.82,45.91],[128.98,45.81],[129.2,45.9],[129.39,46.18],[129.56,46.27],[129.64,46.43],[129.9,46.54],[129.97,46.69],[130.33,46.76]]]},{"n":"岷江","rank":2,"segs":[[[103.72,29.56],[104.0,29.11],[104.24,29.0],[104.31,28.84],[104.6,28.74]]]},{"n":"澜沧江","rank":2,"segs":[[[96.94,31.97],[97.2,31.49],[97.2,31.07],[97.38,30.91],[97.38,30.69],[97.94,30.16],[98.14,29.75],[98.34,29.57],[98.44,29.28],[98.63,29.07],[98.57,28.92],[98.84,28.29],[98.89,27.89],[99.02,27.72],[98.99,27.42],[99.15,26.98],[99.1,25.91],[99.14,25.7],[99.33,25.39],[99.25,25.18],[99.85,24.57],[100.08,24.46],[100.33,24.54],[100.52,24.26],[100.47,23.89],[100.32,23.82],[100.35,23.67],[100.11,23.37],[99.96,22.94],[100.22,22.68],[100.28,22.38],[100.49,22.23],[100.58,22.0],[100.52,21.96],[100.83,21.53],[101.08,21.48],[101.02,21.42],[101.07,21.25],[100.89,21.04],[100.61,20.93],[100.39,20.52],[100.52,20.48],[100.22,20.42],[100.06,20.28],[99.94,19.83],[100.18,19.96],[100.3,19.75],[100.42,19.71],[100.44,19.34],[100.65,19.43],[101.4,19.35],[101.83,19.59],[102.0,19.62],[102.08,19.55],[102.05,19.45],[101.64,19.15],[101.64,18.96],[101.73,18.88],[101.63,18.75],[101.66,18.22],[101.54,17.95],[101.19,17.62],[101.21,17.36],[101.35,17.24]]]},{"n":"淮河","rank":1,"segs":[[[118.74,33.09],[118.7,33.2],[118.57,33.24],[118.36,32.97],[118.21,32.99],[118.13,33.2],[117.7,33.03]],[[119.28,32.72],[119.34,33.05],[119.24,33.18],[119.08,33.04],[118.82,33.09]],[[118.74,33.1],[118.85,33.1]],[[116.52,32.5],[116.73,32.61],[116.73,32.74],[116.88,32.62],[117.01,32.66],[117.2,32.93],[117.53,32.96],[117.65,32.88],[117.76,33.03]],[[119.62,32.35],[119.5,32.36],[119.4,32.63],[119.25,32.72]],[[113.72,32.42],[113.85,32.4],[113.95,32.22],[114.13,32.43],[114.44,32.25],[114.95,32.23],[115.11,32.33],[115.56,32.37]],[[115.56,32.4],[115.99,32.61],[116.17,32.42],[116.29,32.51],[116.44,32.42],[116.52,32.48]],[[117.76,33.03],[118.67,33.18],[118.88,33.36],[119.04,33.58],[119.38,33.82],[119.49,34.08]]]},{"n":"雅鲁藏布江","rank":2,"segs":[[[87.66,29.15],[87.78,29.33],[87.99,29.4],[88.4,29.32],[90.01,29.36],[90.43,29.23],[90.74,29.33],[90.76,29.27],[90.89,29.31],[92.42,29.23],[92.59,29.07],[93.0,28.99],[93.11,29.07],[93.15,28.97],[93.28,28.92],[93.47,29.11],[93.85,29.07],[94.36,29.22]]]},{"n":"湘江","rank":2,"segs":[[[110.62,25.49],[110.74,25.71],[111.16,26.02],[111.27,26.3],[111.59,26.26],[111.57,26.42],[111.7,26.6],[111.73,26.53],[111.85,26.58],[111.86,26.48],[111.97,26.41],[112.62,26.58],[112.67,26.71],[112.56,26.75],[112.65,26.82],[112.58,26.86],[112.62,26.98],[112.73,26.95],[112.69,27.03],[112.88,27.24],[112.86,27.37],[112.99,27.34],[113.09,27.46],[113.07,27.78],[112.82,27.74],[112.92,27.89],[112.87,28.21],[112.68,28.44],[112.72,28.56],[112.61,28.57],[112.78,28.72],[112.89,29.08]]]},{"n":"闽江","rank":2,"segs":[[[117.49,27.87],[117.33,27.53],[117.57,27.24],[117.77,26.79],[117.97,26.72],[118.0,26.54],[118.23,26.58],[118.36,26.49],[118.4,26.33],[118.65,26.35],[118.86,26.14],[119.08,26.06]],[[103.62,32.72],[103.75,31.85],[103.62,31.0],[103.85,30.42],[103.82,29.95],[103.72,29.56]]]},{"n":"嘉陵江","rank":2,"segs":[[[106.88,34.21],[106.63,33.96],[106.2,33.74],[106.2,33.64],[105.99,33.47],[106.11,33.27],[106.01,33.14],[106.06,33.01],[105.86,32.8],[105.8,32.4],[105.64,32.22],[105.61,32.04],[105.66,31.82],[105.73,31.84],[105.75,31.72],[105.86,31.66],[105.89,31.42],[105.98,31.42],[105.93,31.24],[106.17,31.14],[106.11,31.03],[106.3,30.86],[106.08,30.76],[105.95,30.36],[106.16,30.14],[106.07,29.97],[106.19,29.83],[106.13,29.75],[106.38,29.51],[106.31,29.33],[106.44,29.31]]]},{"n":"韩江","rank":2,"segs":[[[127.18,37.58],[126.96,37.5],[126.74,37.63]]]},{"n":"黄河","rank":1,"segs":[[[97.76,35.09],[97.69,34.91],[97.53,34.86]],[[97.29,34.84],[97.06,34.93]],[[96.16,35.13],[96.81,35.05],[97.07,34.91]],[[97.76,35.09],[97.99,35.07],[98.14,34.87],[98.38,34.79],[98.4,34.61],[98.32,34.52],[98.5,34.34],[98.7,34.29],[98.71,34.38],[98.83,34.41],[99.05,34.33],[99.05,33.88],[99.3,33.65],[99.39,33.73],[99.76,33.69],[100.15,33.45],[100.28,33.57],[100.23,33.64],[100.75,33.81],[100.98,33.6],[101.01,33.75],[101.37,33.54],[101.73,33.54],[102.08,33.19],[102.37,33.26],[102.46,33.39],[102.33,33.46],[102.13,33.8],[101.18,34.15],[101.08,34.35],[100.86,34.4],[100.78,34.57],[100.58,34.52],[100.24,34.67],[100.11,35.08],[100.16,35.14],[100.01,35.31],[100.18,35.61],[100.33,35.62],[100.72,35.98],[101.27,35.88],[101.58,36.01],[101.84,35.87],[101.98,35.64],[102.32,35.7],[103.0,35.58],[103.24,35.71],[103.06,35.79],[103.32,35.99],[103.9,35.87],[103.88,35.97],[104.09,36.16],[104.57,36.4],[104.58,36.48],[104.44,36.62],[104.18,36.69],[104.14,36.96],[104.83,37.26],[105.71,37.38],[105.82,37.68],[106.35,38.22],[106.4,38.5],[106.71,38.89],[106.57,39.21],[106.54,39.85],[106.96,40.17],[107.08,40.43],[107.52,40.56],[107.57,40.65],[107.98,40.67],[108.25,40.6],[108.4,40.43],[108.71,40.29],[109.21,40.22],[109.42,40.3],[109.52,40.22],[110.01,40.28],[110.42,40.05],[110.84,40.02],[111.22,39.74],[111.16,39.45],[111.26,39.31],[111.21,39.2],[110.89,39.06],[111.01,38.96],[110.89,38.72],[110.73,38.61],[110.65,38.17],[110.24,37.79],[110.25,37.56],[110.48,37.36],[110.53,37.15],[110.37,37.0],[110.39,36.85],[110.09,36.58],[110.1,36.33],[110.16,36.27],[110.1,36.22],[110.21,36.04],[110.15,35.65],[110.32,35.1],[110.03,34.69],[109.92,34.28],[109.95,34.11]],[[97.29,34.84],[97.55,34.88]],[[110.27,34.64],[110.53,34.57],[110.88,34.66],[111.14,34.81],[111.56,34.85],[111.9,35.09],[112.78,34.78],[113.35,34.95],[113.87,34.85]],[[113.87,34.85],[114.15,35.22],[115.05,36.85],[115.55,37.58],[116.65,38.48],[117.15,38.82],[117.48,38.98]],[[113.87,34.85],[114.28,35.12],[114.62,35.42],[115.52,36.02],[116.45,36.78],[117.05,37.15],[117.65,37.42],[118.09,37.56]],[[113.87,34.85],[114.28,35.12],[114.98,35.72],[115.52,36.78],[116.28,37.78],[117.12,38.75],[117.52,39.06]],[[113.87,34.85],[114.32,34.86],[115.68,34.52],[117.16,34.22],[117.93,33.85],[118.51,33.36],[118.86,33.29],[119.16,33.76],[119.52,34.04],[119.95,34.14]],[[114.84,35.02],[114.85,35.18],[115.07,35.38],[115.34,35.49],[115.5,35.72],[115.87,35.87],[115.94,35.98],[116.03,35.96],[116.08,36.1],[116.58,36.4],[116.78,36.69],[117.11,36.79],[117.24,37.02],[117.55,37.14],[117.63,37.24],[118.21,37.37],[118.33,37.59],[118.55,37.62],[118.92,37.82],[119.03,37.78]],[[113.87,34.85],[114.0,34.92],[114.63,34.86],[114.83,34.98]]]},{"n":"黑龙江","rank":2,"segs":[[[140.11,51.76],[139.85,51.57]],[[137.07,50.45],[137.11,50.24],[136.8,50.0],[136.74,49.85],[136.79,49.72]],[[140.71,53.11],[140.57,53.07],[140.24,53.21],[139.89,53.19],[139.66,52.94],[140.05,52.73],[140.1,52.57],[140.26,52.52],[140.4,52.36],[140.32,52.08],[140.1,51.92],[140.18,51.73],[140.04,51.65]],[[139.86,51.58],[139.51,51.52],[139.21,51.34],[138.9,51.36],[138.84,51.23],[138.39,51.06],[137.86,50.71],[137.16,50.58],[136.97,50.44],[136.99,50.37]],[[136.81,49.76],[136.84,49.57],[136.43,49.4],[136.25,49.18],[136.26,49.0],[135.72,48.7],[135.2,48.67],[134.97,48.54],[134.99,48.36],[134.0,48.24],[133.65,48.14],[133.44,47.99],[133.0,48.0],[132.71,47.82],[132.56,47.83],[132.4,47.58],[131.47,47.52],[131.28,47.6],[130.93,47.53],[130.78,47.57],[130.74,47.73],[130.49,47.91],[130.64,48.17],[130.57,48.34],[130.43,48.32],[130.32,48.46],[130.46,48.71],[129.98,48.72],[129.7,48.87],[129.47,49.11],[129.3,49.13],[129.22,49.26],[129.11,49.27],[129.06,49.17],[128.83,49.18],[128.46,49.3],[128.5,49.4],[128.36,49.44],[127.88,49.36],[127.5,49.41],[127.17,49.64],[127.14,49.85],[127.24,50.03]],[[127.59,50.21],[127.32,50.33],[127.35,50.42],[127.27,50.47],[127.35,50.58],[127.26,50.75],[126.89,51.06],[126.93,51.32],[126.76,51.28],[126.86,51.38],[126.62,51.57],[126.67,51.7],[126.37,51.99],[126.49,52.12],[126.24,52.19],[126.36,52.27],[126.23,52.31],[126.26,52.37],[126.1,52.46],[126.11,52.52],[125.88,52.58],[125.98,52.77],[125.86,52.75],[125.71,52.89],[125.51,52.86],[125.59,52.95],[125.47,53.03],[124.91,53.18],[124.73,53.15],[124.69,53.06],[123.42,53.51],[122.66,53.41],[122.11,53.44],[121.19,53.25]]]},{"n":"西江","rank":2,"segs":[[[111.3,23.48],[111.47,23.44],[111.54,23.18],[111.67,23.12],[112.17,23.04],[112.32,23.12],[112.44,23.0],[112.6,23.12],[112.78,23.1],[112.93,22.77],[113.07,22.7],[113.17,22.49]],[[112.8,23.15],[112.98,23.03]],[[112.98,23.04],[112.98,23.04]],[[112.98,23.04],[113.42,23.06]],[[112.98,23.04],[113.08,22.88],[113.21,22.9]],[[113.08,22.76],[113.56,22.57]]]},{"n":"长江口","rank":1,"segs":[[[119.61,32.2],[119.92,32.17],[120.26,31.93],[120.58,31.99],[121.15,31.75]]]},{"n":"渭水","rank":2,"segs":[[[104.2,35.12],[104.65,34.87],[105.72,34.55],[107.75,34.23],[108.25,34.2],[108.71,34.26],[110.27,34.57]]]},{"n":"汾水","rank":2,"segs":[[[112.25,38.85],[112.53,37.85],[112.31,37.39],[111.93,36.94],[111.46,36.02],[111.3,35.61],[110.89,35.5],[110.55,35.5]]]},{"n":"鸭绿江","rank":2,"segs":[[[128.06,42.0],[128.18,41.42],[127.65,41.46],[126.92,41.8],[126.55,41.52],[126.18,41.12],[124.62,40.18],[124.35,39.95]]]},{"n":"大同江","rank":2,"segs":[[[126.88,40.18],[125.95,39.46],[125.75,39.02],[125.42,38.78],[125.18,38.68]]]}],"lakes":[{"n":"巴尔喀什湖","rank":1,"paths":[[[[79.05,46.46],[78.6,45.96],[78.64,46.1],[78.79,46.12],[78.84,46.19],[78.7,46.36],[78.6,46.35],[78.62,46.29],[78.37,46.34],[78.52,46.18],[78.39,46.17],[78.34,46.3],[78.19,46.32],[78.06,46.17],[78.06,46.26],[78.0,46.18],[77.97,46.27],[77.91,46.05],[77.75,46.21],[77.49,46.27],[77.23,46.29],[76.75,46.17],[76.66,46.27],[76.44,46.33],[76.55,46.2],[76.34,46.28],[76.33,46.34],[76.12,46.28],[76.0,46.32],[75.97,46.42],[75.76,46.49],[75.56,46.46],[75.53,46.54],[74.9,46.42],[74.69,46.56],[74.61,46.48],[74.59,46.55],[74.46,46.49],[74.22,46.49],[74.14,46.32],[73.68,46.14],[73.55,46.02],[73.67,45.95],[73.62,45.91],[73.45,45.88],[73.39,45.96],[73.29,45.91],[73.26,45.8],[73.39,45.71],[73.28,45.71],[73.2,45.54],[73.06,45.54],[73.2,45.48],[73.07,45.34],[73.29,45.23],[73.56,44.95],[73.67,44.95],[73.67,44.73],[73.82,44.69],[73.81,44.78],[73.75,44.78],[73.86,44.84],[73.86,45.08],[73.76,45.12],[73.76,45.3],[73.96,45.4],[73.95,45.48],[74.05,45.48],[73.94,45.54],[74.04,45.61],[73.95,45.82],[74.15,45.88],[74.26,45.83],[74.51,45.94],[74.67,46.28],[74.79,46.25],[74.91,46.37],[74.86,46.31],[75.02,46.29],[75.08,46.41],[75.16,46.4],[75.16,46.34],[75.25,46.37],[75.31,46.41],[75.23,46.54],[75.33,46.6],[75.44,46.58],[75.32,46.55],[75.45,46.44],[75.4,46.39],[75.74,46.48],[75.95,46.44],[75.94,46.49],[76.17,46.53],[76.65,46.48],[76.82,46.41],[77.33,46.47],[77.67,46.37],[77.64,46.34],[77.75,46.41],[77.99,46.29],[78.27,46.34],[78.41,46.27],[78.44,46.39],[78.87,46.36],[79.05,46.46]]]]},{"n":"贝加尔湖","rank":1,"paths":[[[[109.87,55.72],[109.58,55.4],[109.51,55.47],[109.33,55.49],[109.54,55.44],[109.28,55.48],[108.92,55.27],[108.91,54.93],[108.82,54.76],[108.62,54.67],[108.69,54.63],[108.05,53.87],[107.93,53.63],[107.38,53.35],[107.26,53.14],[106.47,52.73],[106.6,52.76],[106.66,52.71],[106.33,52.45],[105.69,52.19],[105.36,51.85],[104.97,51.64],[104.5,51.59],[104.38,51.5],[103.46,51.41],[104.02,51.23],[104.56,51.19],[105.7,51.46],[105.98,51.68],[105.96,51.75],[106.09,51.9],[106.05,52.03],[106.15,52.12],[106.37,52.18],[106.66,52.12],[106.8,52.29],[107.82,52.6],[108.17,52.83],[108.15,52.94],[108.48,53.12],[108.86,53.21],[108.88,53.34],[108.79,53.46],[108.42,53.39],[108.82,53.74],[108.98,53.7],[108.93,53.65],[109.0,53.62],[108.9,53.52],[109.1,53.51],[109.13,53.7],[109.51,54.04],[109.43,54.2],[109.47,54.53],[109.61,54.63],[109.6,54.74],[109.76,55.0],[109.71,55.13],[109.89,55.44],[109.82,55.52],[109.96,55.66],[109.87,55.72]]]]},{"n":"洪泽湖","rank":1,"paths":[[[[118.67,33.18],[118.52,33.0],[118.52,32.9],[118.6,32.92],[118.75,33.2],[118.65,33.3],[118.48,33.3],[118.43,33.52],[118.34,33.5],[118.34,33.41],[118.5,33.21],[118.37,33.24],[118.36,33.32],[118.18,33.12],[118.08,33.3],[118.12,33.1],[118.38,33.06],[118.36,32.97],[118.24,32.92],[118.37,32.96],[118.33,32.9],[118.17,32.93],[118.08,33.15],[117.83,33.11],[117.79,32.97],[117.67,32.99],[117.76,32.95],[117.84,32.99],[117.84,33.09],[118.14,33.11],[118.24,32.93],[118.08,33.02],[117.93,32.87],[118.09,33.01],[118.2,32.94],[118.14,32.84],[118.46,32.98],[118.57,33.18],[118.67,33.18]]]],"appear":1194},{"n":"兴凯湖","rank":2,"paths":[[[[132.82,45.15],[132.72,45.09],[132.47,45.26],[132.01,45.26],[131.88,45.16],[131.95,45.06],[131.92,45.0],[132.03,44.94],[132.05,44.82],[131.97,44.77],[132.01,44.68],[132.23,44.58],[132.17,44.6],[132.2,44.53],[132.34,44.49],[132.61,44.68],[132.64,44.83],[132.84,45.06],[132.82,45.15]]]]},{"n":"呼伦湖","rank":2,"paths":[[[[117.31,48.62],[117.21,48.52],[117.26,48.63],[117.21,48.65],[117.66,48.9],[117.63,48.97],[117.7,49.04],[117.78,48.97],[117.93,48.97],[118.01,49.09],[117.75,49.07],[117.75,49.14],[117.63,49.2],[117.67,49.37],[117.54,49.32],[117.28,49.03],[116.95,48.85],[116.95,48.79],[117.09,48.72],[117.06,48.67],[117.16,48.65],[117.06,48.53],[117.31,48.62]]]]},{"n":"太湖","rank":1,"paths":[[[[120.56,31.17],[120.32,30.91],[120.25,30.96],[120.4,31.15],[120.28,31.15],[120.3,31.27],[120.23,31.25],[120.35,31.39],[120.17,31.35],[120.17,31.48],[120.22,31.43],[120.25,31.49],[120.17,31.53],[119.98,31.44],[119.87,31.23],[119.92,31.07],[120.2,30.9],[120.59,31.07],[120.56,31.17]]]]},{"n":"纳木错","rank":2,"paths":[[[[90.39,30.54],[90.32,30.45],[90.74,30.58],[90.81,30.64],[90.8,30.72],[90.96,30.74],[91.0,30.85],[90.94,30.91],[90.85,30.89],[90.87,30.83],[90.69,30.89],[90.66,30.82],[90.56,30.79],[90.29,30.88],[90.26,30.62],[90.32,30.5],[90.39,30.54]]]]},{"n":"博斯腾湖","rank":2,"paths":[[[[87.43,41.85],[87.4,41.81],[87.32,41.88],[87.31,42.0],[86.79,42.12],[86.82,41.99],[86.66,41.84],[87.12,41.92],[87.43,41.85]]]]},{"n":"鄱阳湖","rank":1,"paths":[[[[116.68,29.17],[116.4,28.92],[116.48,29.0],[116.42,29.05],[116.41,28.99],[116.35,29.07],[116.28,29.0],[116.22,29.09],[116.18,28.95],[116.11,28.95],[116.17,29.06],[115.92,29.08],[115.94,29.18],[116.04,29.2],[116.03,29.28],[115.88,29.24],[115.98,29.3],[115.98,29.43],[116.06,29.43],[116.04,29.55],[116.12,29.6],[116.04,29.66],[115.91,29.6],[115.99,29.58],[115.97,29.49],[115.92,29.37],[115.84,29.34],[115.89,29.24],[115.78,29.13],[115.86,29.11],[115.86,29.2],[116.05,29.12],[115.93,29.09],[116.0,29.0],[116.27,28.9],[116.25,28.76],[116.34,28.9],[116.29,28.76],[116.38,28.83],[116.35,28.79],[116.47,28.72],[116.51,28.84],[116.41,29.0],[116.5,29.05],[116.44,29.13],[116.59,29.12],[116.61,29.05],[116.65,29.12],[116.72,29.09],[116.68,29.17]]]]},{"n":"色林错","rank":2,"paths":[[[[89.34,31.82],[89.27,31.76],[88.94,31.89],[88.75,31.83],[88.74,31.76],[88.66,31.84],[88.49,31.8],[88.59,31.68],[88.89,31.71],[88.94,31.68],[88.9,31.59],[89.1,31.53],[89.22,31.66],[89.24,31.79],[89.34,31.82]]]]},{"n":"鄂陵湖","rank":2,"paths":[[[[97.87,34.87],[97.82,34.83],[97.75,34.88],[97.72,35.07],[97.6,35.02],[97.57,34.97],[97.63,34.95],[97.51,34.87],[97.55,34.78],[97.64,34.76],[97.69,34.83],[97.9,34.81],[97.87,34.87]]]]},{"n":"高邮湖","rank":2,"paths":[[[[119.41,32.85],[119.3,32.76],[119.28,32.92],[119.2,32.91],[119.25,32.99],[119.14,33.17],[118.95,32.99],[118.74,33.05],[118.99,32.97],[119.12,33.05],[119.07,33.03],[119.13,33.14],[119.24,33.08],[119.28,32.99],[119.23,33.03],[119.17,32.98],[119.24,32.86],[119.0,32.86],[119.15,32.65],[119.21,32.75],[119.38,32.73],[119.41,32.85]]]]},{"n":"扎陵湖","rank":2,"paths":[[[[97.44,34.99],[97.41,34.96],[97.03,34.98],[97.05,34.92],[97.29,34.81],[97.49,34.96],[97.44,34.99]]]]},{"n":"贝尔湖","rank":2,"paths":[[[[117.57,47.66],[117.86,47.8],[117.79,47.97],[117.68,47.95],[117.5,47.79],[117.57,47.66]]]]},{"n":"巢湖","rank":2,"paths":[[[[117.94,31.55],[117.9,31.51],[117.64,31.63],[117.43,31.56],[117.32,31.7],[117.25,31.64],[117.27,31.55],[117.53,31.42],[117.76,31.58],[117.96,31.49],[117.94,31.55]]]]},{"n":"微山湖","rank":2,"paths":[[[[117.33,34.63],[117.31,34.61],[117.1,34.73],[117.19,34.46],[117.33,34.63]]]],"appear":1560},{"n":"斋桑泊","rank":2,"paths":[[[[84.48,47.96],[84.28,47.76],[83.31,48.08],[83.5,48.2],[83.79,48.23],[83.42,48.27],[83.27,48.58],[83.41,48.78],[84.32,49.05],[84.13,49.08],[83.75,49.35],[83.51,49.41],[83.86,49.66],[83.59,49.51],[83.21,49.56],[83.29,49.46],[83.4,49.49],[83.54,49.35],[83.73,49.38],[83.92,49.28],[84.09,49.1],[83.48,48.91],[83.36,48.81],[83.29,48.45],[83.35,48.37],[83.53,48.31],[83.41,48.21],[83.04,48.17],[82.95,48.22],[82.94,48.16],[83.25,48.0],[83.6,47.97],[84.22,47.67],[84.33,47.69],[84.2,47.74],[84.37,47.74],[84.45,47.88],[84.56,47.92],[84.48,47.96]]]]},{"n":"伊塞克湖","rank":2,"paths":[[[[78.25,42.6],[78.14,42.51],[77.97,42.54],[78.21,42.67],[77.68,42.65],[77.43,42.58],[76.98,42.57],[76.1,42.37],[76.18,42.25],[76.32,42.29],[76.87,42.11],[77.42,42.1],[77.64,42.16],[77.87,42.33],[77.79,42.4],[78.0,42.46],[78.13,42.56],[78.29,42.55],[78.33,42.6],[78.25,42.6]]]]},{"n":"青海湖","rank":1,"paths":[[[[100.72,36.85],[100.64,36.76],[100.5,36.79],[100.19,37.13],[99.9,37.17],[99.68,37.1],[99.75,36.89],[99.59,36.92],[99.55,36.87],[99.72,36.76],[99.76,36.66],[100.09,36.57],[100.36,36.63],[100.64,36.5],[100.73,36.65],[100.68,36.74],[100.77,36.79],[100.72,36.85]]]]},{"n":"洞庭湖","rank":1,"paths":[[[[113.13,29.46],[113.03,29.37],[112.72,29.29],[112.64,29.19],[112.67,29.03],[112.55,28.99],[112.43,29.07],[112.26,29.09],[112.15,28.99],[112.35,28.77],[112.54,28.71],[112.73,28.74],[112.88,28.81],[113.18,29.35],[113.13,29.46]]]]},{"n":"滇池","rank":2,"paths":[[[[102.66,25.02],[102.55,24.72],[102.6,24.62],[102.71,24.66],[102.77,24.8],[102.74,24.93],[102.66,25.02]]]]},{"n":"洱海","rank":2,"paths":[[[[100.16,25.94],[100.09,25.82],[100.16,25.55],[100.24,25.57],[100.27,25.72],[100.24,25.87],[100.16,25.94]]]]},{"n":"罗布泊","rank":2,"paths":[[[[90.15,40.48],[90.02,40.34],[90.12,40.15],[90.04,39.88],[90.26,39.68],[90.58,39.7],[90.84,39.92],[90.9,40.18],[90.74,40.42],[90.42,40.52],[90.15,40.48]]]]},{"n":"居延海","rank":2,"paths":[[[[101.18,42.38],[101.08,42.22],[101.23,42.16],[101.42,42.22],[101.38,42.35],[101.18,42.38]]]]},{"n":"巨野泽","rank":2,"paths":[[[[115.72,35.62],[115.85,35.42],[116.12,35.36],[116.36,35.48],[116.42,35.68],[116.24,35.84],[115.95,35.86],[115.76,35.75],[115.72,35.62]]]]},{"n":"云梦泽","rank":2,"paths":[[[[112.38,30.22],[112.58,29.96],[112.95,29.88],[113.38,29.95],[113.56,30.16],[113.42,30.38],[113.05,30.45],[112.62,30.4],[112.38,30.22]]]],"gone":420}],"corridors":[{"k":"wall_zhanguo","n":"战国长城（秦·赵·燕北长城）","kind":"wall","from":-300,"to":-215,"segs":[[[103.9,35.4],[105.6,36.4],[107.8,38.3],[108.8,38.7]],[[110.0,40.2],[112.0,41.1],[113.4,41.2],[114.6,40.9]],[[115.6,41.4],[116.8,41.8],[118.4,42.2],[120.2,42.1],[122.0,41.6],[123.6,41.3]]]},{"k":"wall_qin","n":"秦长城","kind":"wall","from":-214,"to":-122,"segs":[[[103.9,35.4],[105.6,36.4],[107.8,38.3],[108.8,38.7],[110.0,39.3],[111.6,41.0],[112.6,41.3],[116.2,41.8],[117.4,42.1],[118.6,42.3],[119.8,42.3],[123.6,41.4],[125.3,40.6]]]},{"k":"wall_han","n":"汉长城","kind":"wall","from":-121,"to":220,"segs":[[[103.9,35.4],[105.6,36.4],[107.8,38.3],[108.8,38.7],[110.0,39.3],[111.6,41.0],[112.6,41.3],[116.2,41.8],[117.4,42.1],[118.6,42.3],[119.8,42.3],[123.6,41.4],[125.3,40.6]]]},{"k":"wall_han_hexi","n":"汉长城（河西段）","kind":"wall","from":-111,"to":220,"segs":[[[103.9,35.4],[103.6,36.3],[103.1,37.0],[102.6,37.9],[101.6,38.5],[100.4,39.0],[99.5,39.6],[96.2,40.6],[95.0,40.7],[93.9,40.4],[92.5,40.5],[90.8,40.5]]]},{"k":"wall_ming","n":"明长城","kind":"wall","from":1368,"to":1948,"segs":[[[98.2,39.8],[98.9,39.7],[100.4,38.95],[101.4,38.7],[103.3,37.5],[104.1,37.2],[105.2,37.5],[106.2,38.3],[106.5,39.0],[106.9,38.6],[107.4,37.8],[108.3,37.6],[109.2,37.9],[110.6,39.0],[112.3,39.7],[113.3,40.3],[114.2,40.5],[115.6,41.1],[118.3,40.4],[119.1,40.1],[119.8,40.0]]]},{"k":"wall_ming_liaodong","n":"辽东边墙","kind":"wall","from":1442,"to":1644,"segs":[[[119.8,40.0],[120.5,40.7],[121.2,41.2],[123.9,42.6],[124.4,42.1],[124.6,41.4],[124.3,40.8],[124.4,40.2]]]},{"k":"zhidao","n":"秦直道","kind":"road","from":-212,"to":220,"segs":[[[108.7,34.5],[108.6,35.2],[108.7,35.9],[109.7,38.8],[109.9,40.5]]]},{"k":"silk_hexi","n":"丝绸之路·河西道","kind":"road","from":-121,"to":1400,"segs":[[[108.94,34.34],[107.6,34.4],[106.6,34.6],[105.7,34.6],[104.8,35.4],[103.8,36.06],[103.1,37.0],[102.6,37.93],[101.6,38.5],[100.45,38.93],[99.5,39.6],[98.5,39.75],[97.3,40.2],[96.2,40.5],[94.66,40.14],[93.9,40.35]]]},{"k":"silk_north","n":"丝绸之路·天山南路","kind":"road","from":-60,"to":1400,"segs":[[[93.9,40.35],[93.5,41.5],[93.5,42.8],[91.5,43.1],[89.2,42.95],[87.6,42.0],[86.1,41.75],[84.2,41.8],[82.96,41.72],[81.3,41.3],[80.26,41.17],[78.5,40.4],[75.98,39.47],[73.8,39.7],[71.5,40.2],[69.3,40.5],[67.0,39.7]]]},{"k":"silk_south","n":"丝绸之路·昆仑北路","kind":"road","from":-100,"to":1000,"segs":[[[93.9,40.35],[92.0,40.5],[89.9,40.5],[88.17,39.02],[86.6,38.4],[81.6,37.2],[79.93,37.11],[77.25,38.4],[76.4,39.0],[75.98,39.47]]]},{"k":"canal_tongji","n":"隋唐大运河·通济渠","kind":"canal","from":605,"to":1292,"segs":[[[112.45,34.62],[113.3,34.85],[114.31,34.8],[115.65,34.42],[116.3,34.0],[117.6,33.3],[118.4,33.1],[119.02,33.6]]]},{"k":"canal_hangou","n":"邗沟 · 江南河","kind":"canal","from":605,"to":1292,"segs":[[[119.02,33.6],[119.3,32.9],[119.45,32.2],[120.6,31.3],[120.75,30.9],[120.5,30.5],[120.15,30.27]]]},{"k":"canal_yongji","n":"隋唐大运河·永济渠","kind":"canal","from":608,"to":1292,"segs":[[[113.4,34.9],[113.9,35.3],[114.4,36.1],[114.9,36.6],[115.7,37.75],[116.8,38.8],[117.2,39.1],[116.65,39.9]]]},{"k":"canal_jinghang","n":"京杭大运河","kind":"canal","from":1293,"to":1948,"segs":[[[116.65,39.9],[117.0,39.5],[117.2,39.1],[116.85,38.3],[116.3,37.45],[115.7,36.85],[116.6,35.4],[117.2,34.26],[118.3,33.96],[119.02,33.6],[119.45,32.2],[120.6,31.3],[120.75,30.9],[120.5,30.5],[120.15,30.27]]]},{"k":"sea_silk","n":"海上丝绸之路","kind":"sea","from":618,"to":1433,"segs":[[[118.6,24.9],[118.3,23.8],[116.7,22.6],[114.5,22.0],[113.26,23.13],[112.5,21.5],[110.9,19.4],[109.6,17.4],[109.2,15.6],[109.3,13.8],[109.0,12.0],[107.4,10.0],[104.8,7.0],[102.25,2.2]]]},{"k":"zhenghe","n":"郑和下西洋航线","kind":"sea","from":1405,"to":1433,"segs":[[[118.8,32.06],[119.5,32.1],[120.4,31.9],[121.1,31.5],[122.0,30.6],[121.5,28.4],[120.3,26.3],[119.6,25.95],[119.0,24.6],[117.9,23.2],[115.5,21.9],[112.9,20.6],[110.9,19.4],[109.6,17.4],[109.2,15.6],[109.3,13.8],[109.0,12.0],[107.4,10.0],[104.8,7.0],[102.25,2.2]]]}],"milestones":[{"k":"zhanguo","y":-403,"t":"周威烈王命韩、赵、魏为诸侯（三家分晋）","site":"洛阳 · 晋阳","c":[112.45,34.62],"src":[["资治通鉴",["卷1"]]]},{"k":"zhanguo","y":-386,"t":"周安王册命田和为齐侯，田氏代齐，七雄形成","site":"临淄","c":[118.35,36.82]},{"k":"zhanguo","y":-381,"t":"楚悼王任吴起变法强兵，南平百越、北并陈蔡却三晋、西伐秦","site":"郢都（江陵）","c":[112.2,30.35]},{"k":"zhanguo","y":-375,"t":"韩哀侯攻灭郑国并迁都新郑；前376年三家废晋静公尽分晋地","site":"新郑","c":[113.74,34.4],"src":[["史记",["卷39","卷45"]]]},{"k":"zhanguo","y":-356,"t":"秦孝公任商鞅变法强秦；前350年迁都咸阳","site":"栎阳","c":[109.48,34.72]},{"k":"zhanguo","y":-353,"t":"桂陵之战：齐孙膑、田忌“围魏救赵”，大破庞涓","site":"桂陵（长垣）","c":[114.67,35.2]},{"k":"zhanguo","y":-341,"t":"马陵之战孙膑破庞涓；前340年商鞅俘公子卬，收河西部分失地","site":"马陵 · 安邑","c":[115.42,36.12],"src":[["史记",["卷65","卷68"]]]},{"k":"zhanguo","y":-330,"t":"雕阴之战公孙衍破魏，魏尽献河西；前328年再纳上郡十五县","site":"雕阴 · 上郡","c":[109.35,36.15],"src":[["史记",["卷5"]],["资治通鉴",["卷2"]]]},{"k":"zhanguo","y":-323,"t":"公孙衍发起“五国相王”，并促成五国合纵攻秦函谷关（前318年）","site":"函谷关（灵宝）","c":[110.92,34.63]},{"k":"zhanguo","y":-316,"t":"秦司马错灭巴、蜀；前312年丹阳之战破楚取汉中","site":"成都 · 汉中","c":[104.07,30.67],"src":[["史记",["卷5","卷40","卷70"]]]},{"k":"zhanguo","y":-307,"t":"赵武灵王推行“胡服骑射”强兵，连年略中山，北破林胡楼烦辟云中九原","site":"邯郸","c":[114.48,36.61],"src":[["史记",["卷43","卷110"]]]},{"k":"zhanguo","y":-306,"t":"楚怀王发兵灭越，尽取旧吴之地，东扩至海","site":"会稽（绍兴）","c":[120.58,30.0]},{"k":"zhanguo","y":-300,"t":"燕将秦开大破东胡却地千里，筑北长城置燕北五郡","site":"襄平（辽阳）","c":[123.17,41.27],"src":[["史记",["卷110"]]]},{"k":"zhanguo","y":-296,"t":"赵惠文王彻底攻灭中山国；齐、韩、魏三国合纵攻秦，败秦军于函谷关","site":"灵寿（中山）","c":[114.38,38.31]},{"k":"zhanguo","y":-286,"t":"齐湣王灭宋，齐楚魏三分宋地（魏得商丘、楚得彭城、齐得定陶）","site":"商丘 · 定陶","c":[115.65,34.42]},{"k":"zhanguo","y":-284,"t":"燕昭王拜乐毅统五国联军破齐，连下七十余城","site":"临淄","c":[118.35,36.82],"src":[["史记",["卷80"]]]},{"k":"zhanguo","y":-279,"t":"即墨之战：齐将田单摆“火牛阵”大破燕军，收复七十余城","site":"即墨 · 临淄","c":[120.45,36.39],"src":[["史记",["卷82"]]]},{"k":"zhanguo","y":-278,"t":"秦白起拔楚都郢置南郡，楚迁都于陈，屈原自沉汨罗江","site":"郢都（江陵）","c":[112.2,30.35],"src":[["史记",["卷73","卷84"]]]},{"k":"zhanguo","y":-272,"t":"秦宣太后诱杀义渠戎王于甘泉宫，起兵灭义渠，置陇西、北地、上郡","site":"咸阳 · 义渠","c":[107.64,35.71],"src":[["史记",["卷110"]]]},{"k":"zhanguo","y":-260,"t":"长平之战：赵纳韩上党、易将赵括“纸上谈兵”，白起坑杀赵卒四十万","site":"长平（高平）","c":[112.92,35.8],"src":[["史记",["卷73","卷81"]],["资治通鉴",["卷5"]]]},{"k":"zhanguo","y":-257,"t":"邯郸之战：魏信陵君“窃符救赵”合楚春申君大破秦军","site":"邯郸","c":[114.48,36.61]},{"k":"zhanguo","y":-256,"t":"秦灭西周国迁九鼎；蜀守李冰修筑都江堰","site":"都江堰 · 王城（洛阳）","c":[103.62,31.0]},{"k":"zhanguo","y":-249,"t":"楚考烈王废鲁顷公为家人，鲁国绝祀；秦吕不韦灭东周置三川郡","site":"曲阜 · 洛阳","c":[116.99,35.6],"src":[["史记",["卷33"]],["资治通鉴",["卷6"]]]},{"k":"zhanguo","y":-247,"t":"蒙骜攻赵取晋阳等三十七城，秦置太原郡","site":"晋阳","c":[112.55,37.87]},{"k":"zhanguo","y":-246,"t":"韩水工郑国入秦开凿三百里“郑国渠”，关中自此成沃野","site":"泾阳","c":[108.82,34.64],"src":[["史记",["卷29"]]]},{"k":"zhanguo","y":-242,"t":"蒙骜攻魏取二十城初置东郡，秦地东接齐境","site":"濮阳","c":[115.03,35.76]},{"k":"zhanguo","y":-241,"t":"五国最后合纵攻秦败于蕞；楚畏秦自陈东迁寿春","site":"寿春","c":[116.78,32.58]},{"k":"zhanguo","y":-238,"t":"秦王政亲政，平嫪毐、罢吕不韦，部署灭六国方略","site":"咸阳","c":[108.71,34.33]},{"k":"zhanguo","y":-236,"t":"王翦、桓齮攻赵邺城取九城，拉开秦灭六国序幕","site":"邺城","c":[114.35,36.32]},{"k":"zhanguo","y":-230,"t":"秦灭韩：内史腾急袭新郑俘韩王安，置颍川郡","site":"新郑","c":[113.74,34.4]},{"k":"zhanguo","y":-228,"t":"秦灭赵：王翦克邯郸俘赵王迁，公子嘉奔代自立","site":"邯郸","c":[114.48,36.61]},{"k":"zhanguo","y":-226,"t":"荆轲上年刺秦不中；王翦破燕拔蓟城，燕王喜走辽东","site":"蓟城","c":[116.32,39.9]},{"k":"zhanguo","y":-225,"t":"秦灭魏：王贲引河沟水灌大梁，魏王假降，魏亡","site":"大梁","c":[114.35,34.79]},{"k":"zhanguo","y":-223,"t":"秦灭楚：前224王翦俘负刍、项燕立昌平君；是年并败死楚亡","site":"寿春","c":[116.78,32.58],"src":[["史记",["卷6","卷73"]]]},{"k":"zhanguo","y":-222,"t":"王贲灭燕与代，王翦定江南置会稽郡，唯余齐国","site":"襄平（辽阳）","c":[123.17,41.27]},{"k":"qin","y":-221,"t":"王贲受齐王建降，秦王嬴政统一六国称始皇帝，行郡县、书同文车同轨","site":"咸阳","c":[108.71,34.33],"src":[["史记",["卷6"]]]},{"k":"qin","y":-215,"t":"蒙恬北击匈奴收复河套，其后数年连筑长城","site":"九原（河套）","c":[109.9,40.6],"src":[["史记",["卷6","卷88"]],["资治通鉴",["卷7"]]]},{"k":"qin","y":-214,"t":"秦军开凿灵渠通湘漓，平定岭南置桂林、象、南海三郡","site":"灵渠 · 番禺","c":[113.26,23.13],"src":[["史记",["卷6","卷112"]],["全唐文",["卷804"]]]},{"k":"qin","y":-213,"t":"秦始皇采李斯议下“焚书令”，次年于咸阳坑杀方士儒生","site":"咸阳","c":[108.71,34.33],"src":[["史记",["卷6"]]]},{"k":"qin","y":-212,"t":"蒙恬奉诏修筑秦直道（九原至云阳）","site":"九原 · 云阳","c":[109.2,37.4],"src":[["史记",["卷6","卷88"]],["资治通鉴",["卷7"]]]},{"k":"qin","y":-210,"t":"沙丘政变：始皇崩于沙丘，赵高李斯矫诏杀扶苏立胡亥","site":"沙丘（广宗）","c":[115.15,37.07],"src":[["史记",["卷6","卷87"]]]},{"k":"qin","y":-209,"t":"陈胜吴广大泽乡起义建张楚；武臣、韩广、田儋相继复立赵、燕、齐","site":"大泽乡","c":[116.6,33.6],"src":[["史记",["卷48"]]]},{"k":"qin","y":-207,"t":"项羽巨鹿之战破釜沉舟；南海尉赵佗绝秦道，据南海郡自守","site":"巨鹿 · 番禺","c":[115.03,37.22],"src":[["史记",["卷7","卷16","卷113"]],["资治通鉴",["卷12"]]]},{"k":"qin","y":-206,"t":"子婴降刘邦，秦亡；鸿门宴后项羽分封十八诸侯，楚汉争霸开启","site":"鸿门（临潼）","c":[109.21,34.37],"src":[["史记",["卷7","卷8"]],["汉书",["卷1上"]],["资治通鉴",["卷9"]]]},{"k":"qin","y":-204,"t":"韩信于井陉背水一战灭赵，楚汉两军于荥阳、成皋持久相持","site":"井陉 · 成皋","c":[113.89,37.97],"src":[["史记",["卷8","卷92"]],["资治通鉴",["卷10"]]]},{"k":"qin","y":-203,"t":"楚汉久持后“鸿沟议和”中分天下，刘邦旋毁约东追项羽","site":"成皋 · 鸿沟","c":[113.38,34.82],"src":[["史记",["卷7"]],["资治通鉴",["卷10","卷11"]]]},{"k":"xihan","y":-202,"t":"韩信等垓下十面埋伏灭项羽，汉高祖刘邦称帝，旋都关中","site":"垓下 · 长安","c":[108.94,34.26]},{"k":"xihan","y":-200,"t":"汉高祖亲征匈奴困于白登，汉初遂行和亲之策","site":"平城（大同）","c":[113.3,40.09]},{"k":"xihan","y":-180,"t":"周勃、陈平诛灭诸吕迎立汉文帝，开启休养生息之政","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-167,"t":"汉文帝废除肉刑、免收全国田租，与景帝轻徭薄赋共创“文景之治”","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-154,"t":"汉景帝削藩引发七国之乱，周亚夫三月平叛固集权","site":"睢阳（商丘）","c":[115.65,34.42]},{"k":"xihan","y":-138,"t":"张骞出使西域，凿空丝绸之路","site":"大宛 · 大月氏","c":[67.0,39.7]},{"k":"xihan","y":-134,"t":"汉武帝采董仲舒策独尊儒术，兴太学、初令郡国察举孝廉","site":"长安","c":[108.94,34.26]},{"k":"xihan","y":-133,"t":"马邑之谋：汉武帝纳王恢策于马邑设伏诱击单于未果，汉匈全面战争爆发","site":"马邑（朔州）","c":[112.43,39.33]},{"k":"xihan","y":-127,"t":"卫青收复河套置朔方郡；主父偃献《推恩令》削弱诸侯","site":"朔方 · 长安","c":[108.7,40.78]},{"k":"xihan","y":-121,"t":"霍去病两次河西之战受降浑邪王，初置武威、酒泉郡","site":"焉支山（河西）","c":[101.0,38.6]},{"k":"xihan","y":-119,"t":"漠北之战，卫青破单于、霍去病封狼居胥","site":"狼居胥山（肯特山）","c":[109.0,48.0]},{"k":"xihan","y":-118,"t":"汉武帝改铸五铢钱、推行盐铁官营，继行均输平准，财权收归中央","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-111,"t":"路博德、杨仆平定南越设九郡；分河西置张掖、敦煌郡","site":"番禺 · 敦煌","c":[113.26,23.13]},{"k":"xihan","y":-110,"t":"汉武帝灭闽越国迁其民于江淮，并于海南岛置珠崖、儋耳二郡","site":"东冶 · 珠崖（福州 · 海口）","c":[119.3,26.08]},{"k":"xihan","y":-109,"t":"汉武帝发兵平西南夷，滇王降汉，置益州郡赐金印","site":"滇池（昆明）","c":[102.71,24.96]},{"k":"xihan","y":-108,"t":"汉军攻灭卫氏朝鲜，设乐浪、玄菟、真番、临屯四郡","site":"王险城（乐浪）","c":[125.75,39.03]},{"k":"xihan","y":-101,"t":"贰师将军李广利伐大宛四年而克，丝路昆仑北路畅通","site":"敦煌 · 于阗","c":[79.93,37.11]},{"k":"xihan","y":-91,"t":"巫蛊之祸太子刘据兵败湖县自尽；太史令司马迁撰成《史记》","site":"湖县 · 长安","c":[108.94,34.26]},{"k":"xihan","y":-89,"t":"武帝下轮台罪己诏，转向与民休息","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-81,"t":"苏武持节十九载白发归汉；汉昭帝召集盐铁会议辩论国策","site":"长安","c":[108.94,34.26]},{"k":"xihan","y":-74,"t":"大将军霍光废昌邑王刘贺，迎立汉宣帝开启昭宣中兴","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-61,"t":"赵充国率军平定河湟先零诸羌，首创河湟军屯并置破羌县","site":"临羌 · 湟水（青海西宁）","c":[101.78,36.62]},{"k":"xihan","y":-60,"t":"汉廷设西域都护府（郑吉首任），西域正式纳入版图","site":"乌垒城（轮台）","c":[84.25,41.78]},{"k":"xihan","y":-51,"t":"呼韩邪单于入长安朝觐，汉宣帝画麒麟阁十一功臣","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":-36,"t":"陈汤矫制发兵远征康居斩郅支单于，“犯强汉者虽远必诛”","site":"郅支城（康居）","c":[71.39,42.9]},{"k":"xihan","y":-33,"t":"昭君出塞，呼韩邪单于入朝和亲","site":"长安 · 朔方","c":[111.65,40.82]},{"k":"xihan","y":-25,"t":"西域都护段会宗复入乌孙平定内乱，安辑葱岭以西诸国","site":"赤谷城（伊塞克湖）","c":[78.39,42.42]},{"k":"xihan","y":-8,"t":"汉成帝改置三公；王莽任大司马，王氏外戚掌权","site":"长安","c":[108.9,34.27]},{"k":"xihan","y":6,"t":"王莽受封安汉公专擅朝政，汉平帝崩后立孺子婴居摄称“假皇帝”","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":8,"t":"外戚王莽迫孺子婴禅让，于未央宫即真天子位，改国号“新”，西汉亡","site":"长安","c":[108.94,34.34]},{"k":"xihan","y":9,"t":"王莽推行王田、私属与五均六筦托古改制，四方民变渐起","site":"长安","c":[108.94,34.26]},{"k":"xihan","y":11,"t":"黄河于魏郡元城决口，禹贡北流故道断绝泛滥兖豫","site":"元城（大名）","c":[115.28,36.26]},{"k":"xihan","y":17,"t":"绿林军起于绿林山；次年樊崇起赤眉军于琅琊，新莽末年大起义爆发","site":"绿林山（京山）","c":[113.07,31.05]},{"k":"xihan","y":23,"t":"绿林军立刘玄为更始帝，刘秀昆阳破莽军；更始军入长安，王莽被杀","site":"昆阳 · 长安","c":[113.3,33.73]},{"k":"xihan","y":24,"t":"更始帝刘玄入都长安；刘秀以大司马北渡独立经略河北，拔邯郸诛王郎","site":"邯郸 · 长安","c":[114.48,36.61]},{"k":"donghan","y":25,"t":"赤眉军入长安覆灭更始政权；萧王刘秀于鄗城称帝兴复汉室，定都洛阳","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":36,"t":"吴汉攻克成都灭公孙述，光武帝刘秀统一全国","site":"成都","c":[104.07,30.57]},{"k":"donghan","y":39,"t":"光武帝下诏核查全国垦田与户口（度田），打击豪强隐匿田赋","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":43,"t":"伏波将军马援南征交趾平二征起义，立铜柱定汉界","site":"交趾（河内）","c":[105.85,21.03]},{"k":"donghan","y":48,"t":"匈奴日逐王比南附东汉称呼韩邪单于，匈奴分裂为南北二部，驻美稷","site":"美稷（鄂尔多斯）","c":[110.4,39.5]},{"k":"donghan","y":68,"t":"汉明帝建白马寺，佛教正式传入洛阳","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":69,"t":"王景发卒数十万修渠治河，形成千年安流“王景故道”","site":"荥阳 · 千乘","c":[115.05,35.68]},{"k":"donghan","y":73,"t":"班超出使西域，重开丝路","site":"鄯善","c":[89.9,40.5]},{"k":"donghan","y":79,"t":"汉章帝亲临白虎观讲议五经同异，班固撰《白虎通义》与《汉书》","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":89,"t":"窦宪破北匈奴于稽落山，登燕然山勒石记功","site":"燕然山（杭爱山）","c":[100.5,47.5]},{"k":"donghan","y":91,"t":"金微山之战：耿夔大破北匈奴，北单于西遁","site":"金微山（阿尔泰山）","c":[91.5,47.2]},{"k":"donghan","y":92,"t":"永元之隆：汉和帝联结郑众诛大将军窦宪，东汉达极盛","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":97,"t":"班超遣甘英出使大秦（罗马）","site":"疏勒（喀什）","c":[75.99,39.47]},{"k":"donghan","y":105,"t":"蔡伦奏进改进造纸术（蔡侯纸）","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":107,"t":"永初羌乱爆发席卷凉州，东汉罢西域都护","site":"凉州（陇右）","c":[104.9,35.6],"src":[["后汉书",["卷87","卷88"]]]},{"k":"donghan","y":123,"t":"班勇任西域长史屯兵柳中破北匈奴，复通西域","site":"柳中（高昌）","c":[89.55,42.85],"src":[["后汉书",["卷88"]]]},{"k":"donghan","y":132,"t":"张衡造候风地动仪与浑天仪","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":144,"t":"护羌校尉赵冲战殁，西羌大乱席卷关陇；汉顺帝崩，梁冀专权","site":"安定 · 洛阳","c":[107.05,35.55]},{"k":"donghan","y":159,"t":"汉桓帝与单超等五宦官合谋诛灭梁冀外戚集团；段颎于陇右破羌","site":"洛阳 · 陇右","c":[112.45,34.62]},{"k":"donghan","y":166,"t":"党锢之祸：166、169年两兴党狱，清流名士遭禁锢诛戮","site":"洛阳","c":[112.45,34.62]},{"k":"donghan","y":177,"t":"夏育、田晏、臧旻三路伐鲜卑大败，檀石槐称雄漠南","site":"高柳 · 云中 · 雁门","c":[113.75,40.37]},{"k":"donghan","y":184,"t":"张角率太平道发起黄巾起义","site":"巨鹿","c":[115.0,37.2]},{"k":"donghan","y":189,"t":"何进召外兵谋诛宦官遇害，董卓入洛废少帝立献帝，次年焚洛阳西迁长安","site":"洛阳 · 长安","c":[112.45,34.62]},{"k":"donghan","y":195,"t":"孙策渡江创业平定江东；汉献帝自长安东归洛阳","site":"曲阿 · 洛阳","c":[119.58,31.99]},{"k":"donghan","y":196,"t":"曹操迎汉献帝都许，挟天子以令诸侯；始兴屯田","site":"许（许昌）","c":[113.85,34.04]},{"k":"donghan","y":198,"t":"下邳之战：曹操决泗、沂水灌城，擒杀吕布，尽取徐州","site":"下邳（睢宁）","c":[117.95,34.11]},{"k":"donghan","y":200,"t":"官渡之战：曹操奇袭乌巢焚粮，大破袁绍主力；孙策遇刺，孙权继立","site":"官渡 · 京口","c":[114.0,34.75]},{"k":"donghan","y":204,"t":"曹操引漳水围破邺城，领冀州牧，迁霸府于邺","site":"邺（安阳）","c":[114.39,36.1]},{"k":"donghan","y":207,"t":"刘备三顾茅庐请诸葛亮出山，定《隆中对》跨有荆益之策","site":"隆中（襄阳）","c":[112.04,32.0]},{"k":"donghan","y":208,"t":"赤壁之战，孙刘联军破曹，刘备据有荆州","site":"赤壁 · 江陵","c":[113.9,29.85]},{"k":"donghan","y":211,"t":"潼关之战：曹操渡渭离间大破马超、韩遂，平定关陇","site":"潼关","c":[110.29,34.61]},{"k":"donghan","y":214,"t":"刘备入成都迫降刘璋，跨有荆、益二州","site":"成都","c":[104.07,30.57]},{"k":"donghan","y":215,"t":"曹操西征阳平关降汉中张鲁；孙刘湘水划界分荆州；张辽威震逍遥津","site":"南郑 · 临湘 · 合肥","c":[112.97,28.2]},{"k":"donghan","y":216,"t":"曹操于邺城进爵“魏王”，继封魏公加九锡后代汉基业成","site":"邺 · 许","c":[114.39,36.1]},{"k":"donghan","y":219,"t":"刘备于沔阳自立为汉中王；冬吕蒙白衣渡江袭荆州，关羽败亡","site":"汉中 · 麦城","c":[112.12,30.8]},{"k":"sanguo","y":220,"t":"魏王曹操病逝；曹丕采陈群议行九品官人法，旋迫汉献帝禅让建曹魏","site":"洛阳","c":[112.45,34.62],"src":[["三国志",["卷1","卷2","卷22"]],["资治通鉴",["卷69"]]]},{"k":"sanguo","y":221,"t":"闻汉献帝遇害传言，刘备在成都称帝延续汉室正统，国号汉（蜀汉）","site":"成都","c":[104.07,30.57],"src":[["三国志",["卷32"]],["资治通鉴",["卷69"]]]},{"k":"sanguo","y":222,"t":"夷陵之战，陆逊火烧连营大破刘备","site":"夷陵（宜昌）","c":[111.29,30.69],"src":[["三国志",["卷32","卷58"]],["资治通鉴",["卷69"]]]},{"k":"sanguo","y":223,"t":"刘备病逝永安白帝城，临终托孤于丞相诸葛亮","site":"永安（白帝城）","c":[109.57,31.04],"src":[["三国志",["卷32","卷35"]],["资治通鉴",["卷70"]]]},{"k":"sanguo","y":225,"t":"诸葛亮南征孟获，平定南中","site":"南中（滇池）","c":[102.71,25.04],"src":[["三国志",["卷35"]],["资治通鉴",["卷70"]]]},{"k":"sanguo","y":228,"t":"诸葛亮首次北伐，马谡失街亭","site":"街亭（秦安）","c":[105.9,35.0],"src":[["三国志",["卷35","卷39"]],["资治通鉴",["卷71"]]]},{"k":"sanguo","y":229,"t":"吴王孙权于武昌称帝建国号吴，旋东迁建业，三国鼎立定型","site":"建业（南京）","c":[118.8,32.06],"src":[["三国志",["卷47"]],["资治通鉴",["卷71"]]]},{"k":"sanguo","y":230,"t":"孙权遣卫温、诸葛直率万人航海至夷洲","site":"夷洲（台湾）","c":[121.0,23.8],"src":[["三国志",["卷47"]],["资治通鉴",["卷71","卷72"]]]},{"k":"sanguo","y":234,"t":"司马懿坚壁拒守百余日；诸葛亮病逝五丈原，蜀军退回汉中","site":"五丈原（岐山）","c":[107.63,34.33],"src":[["三国志",["卷35"]],["晋书",["卷1"]],["资治通鉴",["卷72"]]]},{"k":"sanguo","y":238,"t":"司马懿远征辽东斩公孙渊，收复辽东与乐浪、带方","site":"襄平（辽阳）","c":[123.17,41.27],"src":[["晋书",["卷1"]],["三国志",["卷3","卷30"]],["资治通鉴",["卷74"]]]},{"k":"sanguo","y":244,"t":"兴势之战：王平据险拒退曹爽伐蜀大军；毌丘俭东征高句丽克丸都","site":"兴势（洋县） · 丸都","c":[107.55,33.52],"src":[["三国志",["卷4","卷9","卷28","卷43"]],["资治通鉴",["卷74"]]]},{"k":"sanguo","y":249,"t":"高平陵之变：司马懿趁曹爽扈帝谒陵闭城夺权，诛曹爽族党尽控曹魏朝政","site":"洛阳","c":[112.45,34.62],"src":[["三国志",["卷4","卷9"]],["晋书",["卷1"]],["资治通鉴",["卷75"]]]},{"k":"sanguo","y":255,"t":"毌丘俭、文钦寿春起兵讨司马师败亡；姜维北伐洮西大破王经","site":"寿春 · 狄道","c":[116.78,32.58],"src":[["三国志",["卷4","卷28","卷44"]],["资治通鉴",["卷76"]]]},{"k":"sanguo","y":260,"t":"甘露之变：魏帝曹髦率宿卫讨司马昭，于南阙下遇弑","site":"洛阳","c":[112.45,34.62],"src":[["三国志",["卷4"]],["晋书",["卷2"]],["资治通鉴",["卷77"]]]},{"k":"sanguo","y":263,"t":"邓艾、钟会率魏军伐蜀，蜀汉亡；曹魏分益州置梁州","site":"成都","c":[104.07,30.57],"src":[["三国志",["卷4","卷28","卷33"]],["资治通鉴",["卷78"]]]},{"k":"sanguo","y":264,"t":"钟会、姜维于成都构乱败亡；孙吴分交州置广州","site":"成都 · 番禺","c":[104.07,30.57],"src":[["三国志",["卷44","卷48"]],["资治通鉴",["卷78"]]]},{"k":"sanguo","y":265,"t":"晋王司马昭卒，子司马炎嗣位后迫魏元帝禅让称帝，建立西晋，曹魏亡","site":"洛阳","c":[112.45,34.62],"src":[["三国志",["卷4"]],["晋书",["卷2","卷3"]],["资治通鉴",["卷79"]]]},{"k":"sanguo","y":272,"t":"西陵之战：陆抗围城打援大破晋将杨肇、迫退羊祜，斩叛将步阐","site":"西陵（宜昌）","c":[111.29,30.69],"src":[["三国志",["卷58"]],["晋书",["卷34"]],["资治通鉴",["卷79"]]]},{"k":"sanguo","y":279,"t":"晋军六路伐吴，王濬楼船下益州","site":"江陵 · 建业","c":[112.24,30.33],"src":[["晋书",["卷3","卷42"]],["资治通鉴",["卷80"]]]},{"k":"sanguo","y":280,"t":"晋水陆大军直捣建业石头城，吴主孙皓面缚出降，西晋灭吴，三国归晋","site":"建业","c":[118.8,32.06],"src":[["晋书",["卷3","卷42"]],["三国志",["卷48"]],["资治通鉴",["卷81"]]]},{"k":"xijin","y":280,"t":"西晋灭吴，三国归晋；颁占田制与罢州郡兵，开启“太康之治”","site":"建业","c":[118.8,32.06],"src":[["资治通鉴",["卷81"]],["晋书",["卷26","卷43"]]]},{"k":"xijin","y":289,"t":"太康年间门阀骄奢斗富；武帝大封诸王出镇重兵，命刘渊领并州匈奴部","site":"晋阳 · 洛阳","c":[112.55,37.87],"src":[["资治通鉴",["卷81","卷82"]],["晋书",["卷101"]]]},{"k":"xijin","y":291,"t":"晋武帝崩后惠帝即位，次年贾南风诛杨骏与辅政宗王，八王之乱爆发","site":"洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷82"]]]},{"k":"xijin","y":299,"t":"关陇氐羌齐万年之乱历两年余始平；江统著《徙戎论》警诫五胡内迁隐患","site":"长安 · 关中","c":[108.94,34.34],"src":[["资治通鉴",["卷82","卷83"]],["晋书",["卷56"]]]},{"k":"xijin","y":301,"t":"入蜀就食的关陇六郡流民推略阳氐帅李特为主，于绵竹起兵反晋","site":"绵竹（成都）","c":[104.2,31.34],"src":[["资治通鉴",["卷82","卷84"]]]},{"k":"xijin","y":303,"t":"司马伦篡位败亡后诸王混战；司马颖据邺、司马颙据长安联兵攻洛阳","site":"邺城（安阳）","c":[114.39,36.1],"src":[["资治通鉴",["卷84","卷85"]]]},{"k":"xijin","y":304,"t":"司马颖遣并州匈奴五部刘渊归离石发兵，刘渊称汉王、李雄称成都王","site":"左国城（离石） · 成都","c":[111.1,37.5],"src":[["资治通鉴",["卷85"]],["晋书",["卷101","卷121"]]]},{"k":"xijin","y":306,"t":"李雄称帝建立成汉；司马越立晋怀帝，八王之乱终结","site":"成都 · 洛阳","c":[104.07,30.57],"src":[["资治通鉴",["卷86"]]]},{"k":"xijin","y":307,"t":"司马睿用王导谋镇建邺，江东初定，王与马共天下之基立","site":"建邺","c":[118.8,32.06],"src":[["资治通鉴",["卷86"]],["晋书",["卷98"]]]},{"k":"xijin","y":311,"t":"永嘉之乱：汉赵刘曜攻陷洛阳，俘晋怀帝","site":"洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷87"]],["晋书",["卷5"]]]},{"k":"xijin","y":313,"t":"晋愍帝在长安即位；祖逖中流击楫渡江北伐","site":"长安 · 京口","c":[119.45,32.2],"src":[["资治通鉴",["卷88"]],["晋书",["卷62"]]]},{"k":"xijin","y":316,"t":"刘曜围长安迫降晋愍帝，西晋亡；张氏据凉州、拓跋据代北、慕容据昌黎","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷89","卷91"]],["晋书",["卷108"]]]},{"k":"dongjin","y":317,"t":"司马睿在建康即晋王位建东晋；河西前凉、代北代国、辽东前燕并立","site":"建康","c":[118.8,32.06],"src":[["资治通鉴",["卷90"]]]},{"k":"dongjin","y":319,"t":"刘曜于长安改汉为前赵，石勒在襄国称赵王建后赵，汉赵分裂","site":"长安 · 襄国","c":[114.5,37.07],"src":[["资治通鉴",["卷91"]]]},{"k":"dongjin","y":322,"t":"王敦之乱：王敦自武昌举兵攻入建康，控制东晋朝政","site":"武昌 · 建康","c":[118.8,32.06],"src":[["资治通鉴",["卷92"]]]},{"k":"dongjin","y":327,"t":"前凉张骏擒戊己校尉赵贞，以其地置高昌郡","site":"高昌（吐鲁番）","c":[89.53,42.85],"src":[["晋书",["卷14","卷86"]],["资治通鉴",["卷93"]]]},{"k":"dongjin","y":328,"t":"苏峻之乱：历阳内史苏峻反，攻陷建康台城，温峤、陶侃起兵讨平","site":"建康","c":[118.8,32.06],"src":[["资治通鉴",["卷93","卷94"]]]},{"k":"dongjin","y":329,"t":"石勒于洛阳生擒前赵主刘曜，次年克长安灭前赵，后赵统一北方大部","site":"洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷94"]]]},{"k":"dongjin","y":335,"t":"石虎迁后赵都城至邺；慕容皝据辽东棘城，337年称燕王建前燕","site":"邺城 · 棘城","c":[114.39,36.1],"src":[["资治通鉴",["卷95"]]]},{"k":"dongjin","y":347,"t":"桓温西征灭成汉，收复巴蜀","site":"成都","c":[104.07,30.57],"src":[["资治通鉴",["卷97"]]]},{"k":"dongjin","y":350,"t":"后赵石虎崩后诸子争位自残，大将军冉闵诛胡羯、灭石氏，建冉魏","site":"邺城（安阳）","c":[114.39,36.1],"src":[["资治通鉴",["卷98"]]]},{"k":"dongjin","y":351,"t":"略阳氐帅苻洪子苻健率部自枋头西入潼关克长安，称天王建立前秦","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷98","卷99"]]]},{"k":"dongjin","y":352,"t":"前燕慕容儁大败冉闵灭冉魏，取邺城，正式称帝","site":"魏昌 · 邺城","c":[114.39,36.1],"src":[["资治通鉴",["卷99","卷100"]]]},{"k":"dongjin","y":353,"t":"王羲之与谢安等雅集会稽山阴兰亭，作《兰亭集序》","site":"会稽兰亭","c":[120.49,29.93],"src":[["晋书",["卷80"]],["法书要录",["卷三"]]]},{"k":"dongjin","y":354,"t":"桓温首次北伐至灞上，王猛扪虱谈天下","site":"灞上（长安）","c":[109.08,34.3],"src":[["资治通鉴",["卷99"]],["晋书",["卷114"]]]},{"k":"dongjin","y":356,"t":"桓温第二次北伐大破姚襄，收复故都洛阳，修复先帝陵墓","site":"洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷100"]]]},{"k":"dongjin","y":364,"t":"桓温主持推行“庚戌土断”，整顿侨置州郡户籍以充实东晋赋役","site":"建康","c":[118.8,32.06],"src":[["资治通鉴",["卷101"]]]},{"k":"dongjin","y":369,"t":"枋头之战：桓温北伐受挫，慕容垂大破晋军；垂遭忌投前秦","site":"枋头（浚县）","c":[114.55,35.67],"src":[["资治通鉴",["卷102"]]]},{"k":"dongjin","y":370,"t":"王猛于潞川大破前燕三十万主力，乘胜攻克邺城俘慕容暐，前燕亡","site":"邺城","c":[114.39,36.1],"src":[["资治通鉴",["卷102"]]]},{"k":"dongjin","y":373,"t":"前秦取东晋梁、益二州，周仲孙退走南中，巴蜀入秦","site":"成都","c":[104.07,30.57],"src":[["资治通鉴",["卷103"]]]},{"k":"dongjin","y":376,"t":"前秦灭前凉、代国，苻坚统一北方","site":"姑臧 · 盛乐","c":[102.64,37.93],"src":[["资治通鉴",["卷104"]]]},{"k":"dongjin","y":383,"t":"淝水之战：谢安、谢玄率八万北府兵大破苻坚大军，前秦瓦解","site":"淝水（寿阳）","c":[116.78,32.58],"src":[["资治通鉴",["卷105"]]]},{"k":"dongjin","y":384,"t":"慕容垂建后燕、姚苌建后秦，东晋收复荆襄，次年复取益州","site":"中山 · 长安","c":[114.99,38.52],"src":[["资治通鉴",["卷105","卷106"]],["晋书",["卷9"]]]},{"k":"dongjin","y":385,"t":"乞伏国仁在陇西建西秦；吕光入据姑臧，次年建后凉","site":"枹罕（临夏）","c":[103.21,35.6],"src":[["资治通鉴",["卷106","卷107","卷108"]],["晋书",["卷122"]]]},{"k":"dongjin","y":386,"t":"代王什翼犍之孙拓跋珪于牛川重聚旧部即代王位，旋改国号魏（北魏）","site":"盛乐","c":[111.82,40.38],"src":[["资治通鉴",["卷106"]]]},{"k":"dongjin","y":395,"t":"参合陂之战，北魏大破后燕主力，进据中原","site":"参合陂（大同）","c":[113.7,40.2],"src":[["资治通鉴",["卷108"]]]},{"k":"dongjin","y":397,"t":"秃发乌孤据乐都建南凉；段业、沮渠蒙逊起于建康建北凉，次年徙张掖","site":"乐都 · 张掖","c":[102.4,36.48],"src":[["资治通鉴",["卷109","卷110"]],["晋书",["卷14"]]]},{"k":"dongjin","y":398,"t":"拓跋珪自盛乐迁都平城，正式称帝（北魏道武帝）","site":"平城（大同）","c":[113.3,40.08],"src":[["资治通鉴",["卷110"]]]},{"k":"dongjin","y":399,"t":"南燕慕容德定都广固；孙恩五斗米道起事席卷江东八郡，动摇门阀政治","site":"广固 · 会稽","c":[118.47,36.7],"src":[["资治通鉴",["卷111"]]]},{"k":"dongjin","y":404,"t":"桓玄篡晋建楚，刘裕京口起兵复晋；谯纵建谯蜀，403年后凉降于后秦","site":"京口 · 建康 · 成都","c":[119.45,32.2],"src":[["资治通鉴",["卷113","卷114"]]]},{"k":"dongjin","y":407,"t":"赫连勃勃于朔方建胡夏；冯跋兄弟于龙城弑后燕慕容熙，拥高云建北燕","site":"统万城 · 龙城","c":[108.87,37.99],"src":[["资治通鉴",["卷114"]]]},{"k":"dongjin","y":410,"t":"刘裕北伐攻破广固，灭南燕","site":"广固（青州）","c":[118.47,36.7],"src":[["资治通鉴",["卷115"]]]},{"k":"dongjin","y":413,"t":"刘裕遣朱龄石西征平定谯蜀，收复巴蜀","site":"成都","c":[104.07,30.57],"src":[["资治通鉴",["卷116"]]]},{"k":"dongjin","y":414,"t":"西秦乞伏炽磐袭破乐都灭南凉；北凉沮渠蒙逊迁都姑臧称河西王","site":"乐都 · 姑臧","c":[102.4,36.48],"src":[["资治通鉴",["卷116"]]]},{"k":"dongjin","y":417,"t":"刘裕北伐灭后秦，收复洛阳、长安","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷117","卷118"]]]},{"k":"dongjin","y":420,"t":"晋恭帝禅位于刘裕，东晋亡，宋齐梁陈南朝开启","site":"建康","c":[118.8,32.06],"src":[["资治通鉴",["卷119"]]]},{"k":"nanbei","y":420,"t":"刘裕代晋建宋，南朝开始","site":"建康","c":[118.8,32.06]},{"k":"nanbei","y":427,"t":"北魏取河南关中，太武帝又袭克胡夏都城统万城","site":"统万城 · 洛阳","c":[108.87,37.99]},{"k":"nanbei","y":431,"t":"赫连定灭西秦后被俘，北魏灭胡夏；宋文帝元嘉之治","site":"统万城 · 建康","c":[108.87,37.99]},{"k":"nanbei","y":436,"t":"北魏攻入龙城，北燕亡","site":"龙城（朝阳）","c":[120.45,41.57]},{"k":"nanbei","y":439,"t":"北魏太武帝灭北凉，统一北方，结束十六国","site":"姑臧（凉州）","c":[102.64,37.93]},{"k":"nanbei","y":446,"t":"北魏太武帝采崔浩议下诏灭佛，焚毁寺塔经像，后文成帝复佛","site":"平城","c":[113.3,40.08]},{"k":"nanbei","y":450,"t":"宋文帝元嘉北伐失利，北魏太武帝南征饮马长江","site":"瓜步（六合）","c":[118.85,32.25]},{"k":"nanbei","y":469,"t":"北魏慕容白曜尽取刘宋淮北四州，南北分界南移淮水","site":"东阳（青州）","c":[118.47,36.7]},{"k":"nanbei","y":474,"t":"刘宋桂阳王自寻阳举兵逼建康，萧道成守新亭平叛执掌禁军与朝政","site":"寻阳 · 建康","c":[118.8,32.06]},{"k":"nanbei","y":479,"t":"权臣萧道成继废杀宋后废帝后，迫宋顺帝禅位建南齐，南朝宋亡","site":"建康","c":[118.8,32.06]},{"k":"nanbei","y":485,"t":"北魏冯太后与孝文帝颁行均田制与三长制，奠定田制根基","site":"平城（大同）","c":[113.3,40.08]},{"k":"nanbei","y":494,"t":"北魏孝文帝迁都洛阳，推行汉化改革","site":"洛阳","c":[112.45,34.62]},{"k":"nanbei","y":500,"t":"齐明帝与东昏侯大诛高武子孙及朝臣，雍州刺史萧衍于襄阳起兵","site":"建康 · 襄阳","c":[112.12,32.01]},{"k":"nanbei","y":502,"t":"萧衍率军顺江东下攻克建康，迫齐和帝禅位建梁，开启天监之治","site":"建康","c":[118.8,32.06]},{"k":"nanbei","y":507,"t":"钟离之战：梁将韦睿、曹景宗火攻水淹大破北魏三十万大军","site":"钟离（凤阳）","c":[117.56,32.87]},{"k":"nanbei","y":523,"t":"六镇之乱：破六韩拔陵于沃野镇起兵，北魏边防崩解","site":"沃野镇 · 怀荒镇","c":[109.5,40.95]},{"k":"nanbei","y":528,"t":"河阴之变：尔朱荣奉孝庄帝元子攸入洛，沉胡太后并屠北魏王公两千余人","site":"河阴（洛阳）","c":[112.4,34.8]},{"k":"nanbei","y":529,"t":"梁将陈庆之率七千白袍军北伐连克三十二城，攻入洛阳","site":"洛阳","c":[112.45,34.62]},{"k":"nanbei","y":530,"t":"孝庄帝不甘受制，于洛阳明光殿设伏手刃权臣尔朱荣；尔朱兆反扑陷洛阳","site":"洛阳 · 晋阳","c":[112.45,34.62]},{"k":"nanbei","y":532,"t":"韩陵之战：高欢以少胜多大破尔朱氏二十万联军，入洛阳执掌北魏朝政","site":"韩陵（邺） · 洛阳","c":[114.39,36.1]},{"k":"nanbei","y":534,"t":"魏孝武帝西奔长安依宇文泰，高欢立孝静帝迁都邺城，北魏分裂为东西魏","site":"洛阳 · 邺 · 长安","c":[114.35,36.3]},{"k":"nanbei","y":537,"t":"沙苑之战：宇文泰以少胜多破高欢，创西魏府兵制","site":"沙苑（大荔）","c":[109.94,34.79]},{"k":"nanbei","y":546,"t":"玉壁之战：西魏韦孝宽坚守五十日，挫败东魏高欢大军","site":"玉壁城（稷山）","c":[110.98,35.6]},{"k":"nanbei","y":548,"t":"侯景举兵反梁渡江围台城，次年城陷，梁武帝萧衍饿死","site":"建康","c":[118.8,32.06]},{"k":"nanbei","y":550,"t":"高洋迫东魏禅让建北齐；西魏宇文泰设八柱国十二大将军，关陇集团成型","site":"邺 · 长安","c":[114.39,36.1]},{"k":"nanbei","y":551,"t":"侯景废梁简文帝自称汉帝；次年王僧辩、陈霸先平之，萧绎即位江陵","site":"建康 · 江陵","c":[118.8,32.06]},{"k":"nanbei","y":552,"t":"突厥土门可汗大破柔然，建突厥汗国，称雄漠北","site":"怀荒镇（张北）","c":[114.7,41.6]},{"k":"nanbei","y":553,"t":"西魏尉迟迥伐蜀攻克成都，尽取萧梁巴蜀益州之地","site":"成都","c":[104.07,30.57]},{"k":"nanbei","y":554,"t":"西魏于谨攻陷江陵，梁元帝焚书十四万卷；西魏立萧詧为西梁主","site":"江陵（荆州）","c":[112.24,30.33]},{"k":"nanbei","y":557,"t":"陈霸先诛王僧辩掌梁政，受禅建陈；宇文泰子宇文觉代西魏建北周","site":"建康 · 长安","c":[118.8,32.06]},{"k":"nanbei","y":573,"t":"太建北伐：陈将吴明彻大破北齐，尽复江北淮南之地","site":"寿阳","c":[116.78,32.58]},{"k":"nanbei","y":574,"t":"北周武帝下诏禁佛道二教、沙汰僧尼归农充兵，蓄力统一北方","site":"长安","c":[108.94,34.26]},{"k":"nanbei","y":577,"t":"北周武帝灭北齐，北方再统一","site":"邺城","c":[114.35,36.3]},{"k":"nanbei","y":578,"t":"吕梁之战北周破陈军生擒吴明彻，次年韦孝宽南征尽夺淮南，陈退守长江","site":"彭城 · 寿阳","c":[117.18,34.26]},{"k":"nanbei","y":580,"t":"杨坚以丞相辅政，韦孝宽平尉迟迥，焚毁邺城","site":"邺城（相州）","c":[114.35,36.3]},{"k":"sui","y":581,"t":"杨坚建隋，定都大兴；确立三省六部制，颁《开皇律》","site":"大兴","c":[108.94,34.34],"src":[["资治通鉴",["卷175"]],["隋书",["卷25","卷28"]]]},{"k":"sui","y":587,"t":"隋文帝废西梁国，江陵并入隋境，大造战船备战伐陈","site":"江陵（荆州）","c":[112.24,30.33],"src":[["资治通鉴",["卷176"]]]},{"k":"sui","y":589,"t":"晋王杨广统军渡江，韩擒虎、贺若弼攻克建康擒陈后主，隋灭陈统一全国","site":"建康","c":[118.8,32.06],"src":[["资治通鉴",["卷177"]]]},{"k":"sui","y":599,"t":"东突厥启民可汗内附，隋于河套北筑大利城","site":"朔州 · 大利城","c":[111.82,40.38],"src":[["资治通鉴",["卷178"]]]},{"k":"sui","y":605,"t":"隋炀帝营建东都洛阳、开通济渠；始设进士科创立科举制","site":"洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷180"]],["通典",["卷14"]],["唐摭言",["卷一"]],["旧唐书",["卷119"]]]},{"k":"sui","y":608,"t":"隋炀帝开凿永济渠，北通涿郡，南达黄河","site":"涿郡 · 洛阳","c":[114.4,36.1],"src":[["资治通鉴",["卷181"]]]},{"k":"sui","y":609,"t":"隋炀帝西巡张掖，破吐谷浑，置西海、河源、鄯善、且末四郡","site":"张掖 · 西海郡","c":[100.45,38.93],"src":[["资治通鉴",["卷181"]]]},{"k":"sui","y":610,"t":"隋炀帝开凿江南河，大运河贯通南北","site":"江都","c":[119.41,32.39],"src":[["资治通鉴",["卷181"]]]},{"k":"sui","y":612,"t":"隋炀帝征调百万大军东征高句丽，萨水失利","site":"涿郡 · 辽东","c":[123.17,41.27],"src":[["资治通鉴",["卷181"]]]},{"k":"sui","y":615,"t":"隋炀帝雁门被突厥围困；未几瓦岗军克洛口仓群雄并起","site":"雁门 · 洛口仓","c":[112.88,39.19],"src":[["资治通鉴",["卷182","卷183"]]]},{"k":"sui","y":617,"t":"李渊太原起兵，攻入大兴城；瓦岗军据中原","site":"太原 · 大兴","c":[112.55,37.87],"src":[["资治通鉴",["卷184"]]]},{"k":"sui","y":618,"t":"宇文化及江都兵变弑隋炀帝，隋亡","site":"江都","c":[119.41,32.39],"src":[["资治通鉴",["卷185"]]]},{"k":"tang","y":618,"t":"隋炀帝江都遇弑后，唐王李渊迫隋恭帝杨侑禅让，于长安称帝建立唐朝","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷185"]],["旧唐书",["卷1"]]]},{"k":"tang","y":621,"t":"虎牢之战李世民擒窦建德、降王世充；李靖平萧铣","site":"虎牢 · 江陵","c":[113.2,34.85],"src":[["资治通鉴",["卷189"]],["旧唐书",["卷2"]]]},{"k":"tang","y":622,"t":"刘黑闼称汉东王复据河北，次年败亡；岭南冯盎、交州丘和归唐","site":"洺州 · 交州","c":[114.6,36.7],"src":[["资治通鉴",["卷189","卷190"]]]},{"k":"tang","y":624,"t":"李孝恭、李靖平辅公祏，江南悉定；唐颁武德律令，定均田、租庸调制","site":"丹杨 · 长安","c":[118.8,32.06],"src":[["资治通鉴",["卷190"]],["旧唐书",["卷48"]]]},{"k":"tang","y":626,"t":"玄武门之变：秦王李世民伏兵诛太子建成、齐王元吉，唐高祖退位禅让","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷191"]]]},{"k":"tang","y":627,"t":"唐太宗改元贞观，任房玄龄、杜如晦定官制，虚怀纳谏开创“贞观之治”","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷192"]],["旧唐书",["卷66"]]]},{"k":"tang","y":630,"t":"李靖灭东突厥，西北诸君尊唐太宗为“天可汗”，置定襄、云中都督府","site":"阴山 · 定襄","c":[110.5,41.2],"src":[["资治通鉴",["卷193"]]]},{"k":"tang","y":635,"t":"李靖分道远征吐谷浑抵黄河源柏海，伏允败亡，其子慕容顺举国降唐","site":"伏俟城（共和）","c":[99.7,36.95],"src":[["资治通鉴",["卷194"]],["旧唐书",["卷198"]]]},{"k":"tang","y":640,"t":"侯君集灭高昌，唐置安西都护府","site":"高昌","c":[89.2,42.95],"src":[["资治通鉴",["卷195"]],["旧唐书",["卷198"]]]},{"k":"tang","y":641,"t":"文成公主入藏，与吐蕃松赞干布联姻","site":"逻些（拉萨）","c":[91.11,29.65],"src":[["资治通鉴",["卷196"]],["旧唐书",["卷196上"]]]},{"k":"tang","y":645,"t":"玄奘自天竺载经归长安译经；唐太宗亲征高句丽克辽东城","site":"长安 · 辽东城","c":[108.94,34.26],"src":[["旧唐书",["卷3","卷191"]],["大唐大慈恩寺三藏法师传",["卷六"]],["资治通鉴",["卷197"]]]},{"k":"tang","y":648,"t":"王玄策借吐蕃兵大破中天竺阿罗那顺，声威达南亚","site":"茶镈和罗城（中天竺）","c":[85.13,25.61],"src":[["资治通鉴",["卷199"]],["旧唐书",["卷198"]]]},{"k":"tang","y":653,"t":"长孙无忌等撰成《永徽律疏》（唐律疏议）颁行天下，集礼法大成","site":"长安","c":[108.94,34.26],"src":[["旧唐书",["卷4","卷50"]]]},{"k":"tang","y":657,"t":"苏定方灭西突厥，置昆陵、濛池都护府，唐疆西极咸海","site":"庭州 · 碎叶","c":[89.18,44.0],"src":[["资治通鉴",["卷200"]],["旧唐书",["卷4"]]]},{"k":"tang","y":663,"t":"白江口海战大破日济水军；同年吐蕃禄东赞攻灭吐谷浑，诺曷钵奔凉州","site":"白江口 · 青海","c":[126.7,36.0],"src":[["资治通鉴",["卷201"]]]},{"k":"tang","y":668,"t":"李勣攻克平壤灭高句丽，置安东都护府","site":"平壤","c":[125.75,39.03],"src":[["资治通鉴",["卷201"]],["旧唐书",["卷5"]]]},{"k":"tang","y":670,"t":"大非川之战：薛仁贵败于吐蕃，吐谷浑入吐蕃；吐蕃陷安西四镇","site":"大非川（共和） · 龟兹","c":[99.82,36.28],"src":[["资治通鉴",["卷201"]]]},{"k":"tang","y":676,"t":"安东都护府自平壤内迁辽东故城","site":"辽东（辽阳）","c":[123.17,41.27],"src":[["资治通鉴",["卷202"]],["旧唐书",["卷5"]]]},{"k":"tang","y":679,"t":"裴行俭擒阿史那都支，复置安西四镇；改交州都督府为安南都护府","site":"碎叶 · 安南都护府（交州）","c":[75.29,42.83],"src":[["资治通鉴",["卷202"]]]},{"k":"tang","y":684,"t":"武则天于洛阳废中宗临朝称制，遣军讨平徐敬业扬州起兵","site":"东都洛阳 · 扬州","c":[112.45,34.62],"src":[["资治通鉴",["卷203"]]]},{"k":"tang","y":686,"t":"垂拱年间武则天弃安西四镇，四镇复陷吐蕃","site":"龟兹（库车）","c":[82.96,41.72],"src":[["资治通鉴",["卷201","卷202","卷204"]],["新唐书",["卷221上"]],["全唐文",["卷219"]],["旧唐书",["卷93"]],["唐会要",["卷73"]]]},{"k":"tang","y":690,"t":"武则天改唐为周，定都神都洛阳","site":"神都洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷204"]],["旧唐书",["卷6"]]]},{"k":"tang","y":692,"t":"王孝杰大破吐蕃收复安西四镇，复置安西都护府于龟兹","site":"龟兹（库车）","c":[82.96,41.72],"src":[["资治通鉴",["卷205"]]]},{"k":"tang","y":698,"t":"粟末靺鞨大祚荣于东牟山立震国，后受唐封渤海郡王建渤海国","site":"东牟山（吉林敦化）","c":[128.23,43.37],"src":[["旧唐书",["卷199下"]],["新唐书",["卷219"]],["资治通鉴",["卷210"]]]},{"k":"tang","y":702,"t":"武则天于庭州设北庭都护府，统辖天山北路","site":"北庭都护府（吉木萨尔）","c":[89.18,44.0],"src":[["资治通鉴",["卷207"]],["旧唐书",["卷40"]],["新唐书",["卷40"]]]},{"k":"tang","y":705,"t":"神龙政变：张柬之等拥唐中宗于洛阳复辟，复唐国号","site":"神都洛阳","c":[112.45,34.62],"src":[["资治通鉴",["卷207","卷208"]],["旧唐书",["卷7"]]]},{"k":"tang","y":707,"t":"景龙政变：太子李重俊发羽林兵诛武三思，兵败被杀","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷208"]],["旧唐书",["卷86"]]]},{"k":"tang","y":710,"t":"唐隆政变：李隆基联结太平公主诛韦后，奉唐睿宗复位","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷209"]],["旧唐书",["卷8"]]]},{"k":"tang","y":713,"t":"先天政变：唐玄宗诛太平公主党开启开元盛世；封渤海郡王","site":"长安 · 忽汗城","c":[108.94,34.34],"src":[["资治通鉴",["卷210"]],["旧唐书",["卷8","卷199下"]]]},{"k":"tang","y":727,"t":"凉州都督王君㚟破吐蕃于青海之西，闰九月于甘州南为回纥所杀","site":"凉州","c":[102.64,37.93],"src":[["资治通鉴",["卷213"]]]},{"k":"tang","y":729,"t":"朔方节度使信安王李祎攻拔吐蕃石堡城，固河西陇右防线","site":"石堡城","c":[101.25,36.68],"src":[["资治通鉴",["卷213"]]]},{"k":"tang","y":733,"t":"唐玄宗分全国为开元十五道，置采访使定型道州监察制","site":"长安","c":[108.94,34.34],"src":[["资治通鉴",["卷213"]],["旧唐书",["卷38"]]]},{"k":"tang","y":738,"t":"唐册封皮逻阁为云南王，六诏合一建南诏迁都太和城","site":"太和城（大理）","c":[100.16,25.69],"src":[["资治通鉴",["卷214"]]]},{"k":"tang","y":742,"t":"唐廷改元天宝，沿边常设安西、范阳等十节度使，外重内轻","site":"长安 · 范阳","c":[108.94,34.34]},{"k":"tang","y":744,"t":"骨力裴罗灭后突厥建回鹘汗国，受唐封为怀仁可汗","site":"回鹘牙帐（哈拉巴尔嘎斯）","c":[102.65,47.43]},{"k":"tang","y":747,"t":"高仙芝率军翻越帕米尔远征小勃律，西域震恐归附","site":"连云堡 · 小勃律（吉尔吉特）","c":[74.31,35.92]},{"k":"tang","y":751,"t":"怛罗斯之战，造纸术西传阿拉伯世界","site":"怛罗斯","c":[71.39,42.9]},{"k":"tang","y":753,"t":"鉴真第六次东渡自扬州启航，次年抵日本传播律宗与唐文化","site":"扬州","c":[119.41,32.39]},{"k":"tang","y":755,"t":"安禄山、史思明于范阳起兵，安史之乱爆发","site":"范阳","c":[116.4,39.9]},{"k":"tang","y":756,"t":"马嵬驿兵变诛杨国忠、赐死杨贵妃；唐肃宗灵武即位","site":"马嵬驿（兴平） · 灵武","c":[108.35,34.29]},{"k":"tang","y":757,"t":"郭子仪借回纥兵收复长安、洛阳两京，安庆绪退保邺城","site":"长安 · 洛阳","c":[108.94,34.34]},{"k":"tang","y":763,"t":"安史之乱平定，河朔三镇割据肇端；吐蕃一度攻入长安","site":"长安","c":[108.94,34.34]},{"k":"tang","y":764,"t":"凉州陷于吐蕃，河西走廊被截断，安西北庭孤悬坚守","site":"凉州（武威）","c":[102.64,37.93]},{"k":"tang","y":780,"t":"杨炎推行两税法，赋税制度重大转型","site":"长安","c":[108.94,34.34]},{"k":"tang","y":783,"t":"泾原兵变与奉天之难，唐德宗颁《罪己诏》姑息河朔藩镇","site":"奉天（乾县） · 长安","c":[108.24,34.53]},{"k":"tang","y":786,"t":"沙州陷于吐蕃，唐朝陇右、河西州县尽失","site":"沙州（敦煌）","c":[94.66,40.14]},{"k":"tang","y":790,"t":"吐蕃联结葛逻禄攻陷北庭都护府，安西四镇孤悬绝域，唐廷与西域隔绝","site":"北庭","c":[89.18,44.0]},{"k":"tang","y":805,"t":"永贞内禅：王叔文、柳宗元革新受挫，俱文珍迫顺宗禅位","site":"长安","c":[108.94,34.34]},{"k":"tang","y":817,"t":"李愬雪夜入蔡州平淮西，史称元和中兴","site":"蔡州（汝南）","c":[114.36,33.0]},{"k":"tang","y":821,"t":"长庆科举覆试案引发“牛李党争”，朝臣朋党相倾长达四十余年","site":"长安","c":[108.94,34.26]},{"k":"tang","y":822,"t":"唐蕃长庆会盟：继长安盟誓后再盟于逻些，次年立会盟碑于大昭寺","site":"逻些（拉萨）","c":[91.13,29.65]},{"k":"tang","y":835,"t":"甘露之变：唐文宗与李训谋诛仇士良事败，晚唐宦官专权","site":"长安","c":[108.96,34.29]},{"k":"tang","y":840,"t":"回鹘汗国崩溃；唐武宗与李德裕破回鹘、平泽潞（会昌中兴）","site":"长安 · 振武（大同）","c":[113.3,40.08]},{"k":"tang","y":845,"t":"唐武宗下诏拆毁天下佛寺四千六百余所、僧尼还俗，史称会昌法难","site":"长安","c":[108.94,34.26]},{"k":"tang","y":848,"t":"张议潮沙州起义逐吐蕃，三年后以河西十一州归唐，置归义军","site":"沙州 · 瓜州","c":[94.66,40.14]},{"k":"tang","y":868,"t":"赴援安南之桂林戍卒由庞勋率领起义北攻徐州，截断江淮漕运","site":"徐州 · 桂林","c":[117.18,34.27]},{"k":"tang","y":875,"t":"王仙芝、黄巢于曹州发动唐末大起义","site":"曹州（冤句）","c":[115.5,35.2]},{"k":"tang","y":881,"t":"黄巢破潼关入长安称帝建齐；唐僖宗奔蜀，唐室衰亡","site":"长安","c":[108.93,34.26]},{"k":"tang","y":885,"t":"唐僖宗还京，朱温、李克用等藩镇并立，唐室政令不出畿辅","site":"长安 · 汴州","c":[108.93,34.26]},{"k":"tang","y":895,"t":"李克用入关中讨李茂贞，王建据蜀、杨行密据淮南，藩镇割据成型","site":"晋阳 · 凤翔","c":[112.55,37.87]},{"k":"tang","y":904,"t":"朱温劫唐昭宗毁长安东迁洛阳，旋弑昭宗立哀帝（次年白马之祸）","site":"长安 · 东都洛阳","c":[112.45,34.62]},{"k":"tang","y":907,"t":"朱温逼唐哀帝禅位建后梁，唐朝灭亡","site":"汴州","c":[114.31,34.8]},{"k":"wudai","y":907,"t":"朱温代唐建后梁；王建在成都称帝建前蜀，契丹耶律阿保机称汗","site":"汴州 · 成都","c":[114.31,34.8]},{"k":"wudai","y":909,"t":"后梁册封王审知为闽王，定都福州保境安民","site":"福州（长乐府）","c":[119.3,26.08]},{"k":"wudai","y":910,"t":"吴越王钱镠筑钱塘捍海石塘；徐温掌淮南政固杨吴基业","site":"杭州 · 扬州","c":[120.15,30.27]},{"k":"wudai","y":911,"t":"刘守光在幽州称大燕皇帝，晋王李存勖兴兵讨燕（913年灭桀燕）","site":"幽州","c":[116.4,39.9]},{"k":"wudai","y":916,"t":"耶律阿保机建契丹国，称帝建元神册","site":"临潢（上京）","c":[119.38,43.97]},{"k":"wudai","y":917,"t":"刘龑在番禺称帝建南汉，定都兴王府","site":"兴王府（广州）","c":[113.26,23.13]},{"k":"wudai","y":923,"t":"李存勖于魏州称帝建后唐，旋遣奇兵自郓州渡河袭破汴州，后梁末帝自尽","site":"汴州","c":[114.31,34.8]},{"k":"wudai","y":925,"t":"后唐庄宗遣军灭前蜀并有巴蜀；次年契丹灭渤海国","site":"成都","c":[104.07,30.57]},{"k":"wudai","y":926,"t":"兴教门之变：郭从谦洛阳兵变弑后唐庄宗，李嗣源即位","site":"洛阳 · 邺都","c":[112.45,34.62]},{"k":"wudai","y":927,"t":"后唐册封马殷为楚国王，与荆南高氏分扼湖湘荆襄商道","site":"潭州 · 江陵","c":[112.94,28.23]},{"k":"wudai","y":934,"t":"后唐西川节度使孟知祥兼并东川据有全蜀，趁唐乱于成都称帝建后蜀","site":"成都","c":[104.07,30.57]},{"k":"wudai","y":936,"t":"河东节度使石敬瑭反后唐，认契丹主为父帝割燕云十六州，灭唐建后晋","site":"幽州","c":[116.4,39.9]},{"k":"wudai","y":937,"t":"徐知诰（李昪）代杨吴建南唐，定都金陵","site":"金陵","c":[118.8,32.06]},{"k":"wudai","y":939,"t":"吴权于白藤江设桩大破南汉水军，于交州称王自立，安南脱离中原王朝","site":"交州","c":[105.85,21.03]},{"k":"wudai","y":942,"t":"后晋高祖石敬瑭卒，出帝石重贵即位，用景延广议对契丹“称孙不称臣”","site":"汴州","c":[114.31,34.8]},{"k":"wudai","y":945,"t":"南唐攻灭闽国，与吴越分其地","site":"福州 · 建州","c":[119.3,26.08]},{"k":"wudai","y":947,"t":"契丹南下俘石重贵灭后晋，改国号辽；河东节度使刘知远于太原建后汉","site":"汴州 · 太原","c":[114.31,34.8]},{"k":"wudai","y":951,"t":"枢密使郭威遭后汉隐帝猜忌起兵代汉建后周；刘崇建北汉，南唐灭马楚","site":"汴州 · 太原 · 潭州","c":[112.55,37.87]},{"k":"wudai","y":954,"t":"高平之战：周世宗柴荣亲征，赵匡胤死战大破北汉与辽联军","site":"高平（泽州）","c":[112.92,35.8]},{"k":"wudai","y":955,"t":"周世宗西征后蜀收复秦、凤、成、阶四州，同年冬南征淮南","site":"秦州 · 寿州","c":[116.8,32.5]},{"k":"wudai","y":958,"t":"周世宗三征南唐功成：李璟去帝号献江北淮南十四州","site":"扬州（江都）","c":[119.41,32.39]},{"k":"wudai","y":959,"t":"周世宗北伐辽国，收复瀛、莫、易三州与三关","site":"瓦桥关（雄州）","c":[116.11,38.99]},{"k":"wudai","y":960,"t":"周世宗崩后幼主柴宗训嗣位，殿前都点检赵匡胤陈桥兵变，受禅建宋","site":"陈桥驿","c":[114.5,34.95]},{"k":"beisong","y":960,"t":"殿前都点检赵匡胤发动陈桥兵变，回师开封受后周恭帝禅位，建立北宋","site":"陈桥驿","c":[114.5,34.95]},{"k":"beisong","y":961,"t":"宋太祖“杯酒释兵权”定重文轻武，继设通判、转运使收地方权","site":"开封","c":[114.31,34.8]},{"k":"beisong","y":963,"t":"慕容延钊假道灭虢，北宋平定荆南与湖南","site":"江陵","c":[112.24,30.33]},{"k":"beisong","y":965,"t":"王全斌攻入成都灭后蜀孟昶降，花蕊夫人赋诗叹亡国","site":"成都","c":[104.07,30.67]},{"k":"beisong","y":971,"t":"潘美率宋军克广州，刘鋹降，南汉亡","site":"兴王府（广州）","c":[113.26,23.13]},{"k":"beisong","y":975,"t":"曹彬率宋军攻克金陵，李煜降，南唐亡","site":"金陵","c":[118.8,32.06]},{"k":"beisong","y":976,"t":"斧声烛影：宋太祖万岁殿夜饮暴崩，晋王赵光义即位","site":"开封","c":[114.35,34.79]},{"k":"beisong","y":978,"t":"吴越王钱俶纳土归宋，江南和平统一","site":"杭州","c":[120.15,30.27]},{"k":"beisong","y":979,"t":"宋太宗灭北汉结束十国分裂；高梁河之战北伐失利","site":"高梁河（幽州）","c":[116.35,39.95]},{"k":"beisong","y":986,"t":"雍熙北伐失利，杨业于陈家谷力战殉国","site":"朔州","c":[112.43,39.33]},{"k":"beisong","y":997,"t":"宋太宗分全国为至道十五路，定型“路—州—县”体制","site":"东京开封府","c":[114.35,34.79]},{"k":"beisong","y":1002,"t":"李继迁攻陷北宋灵州改西平府，党项尽据河套平原","site":"灵州（西平府）","c":[106.28,38.09]},{"k":"beisong","y":1004,"t":"辽萧太后与圣宗统军南下抵澶州，寇准力劝宋真宗亲征，订立澶渊之盟","site":"澶州","c":[115.0,35.75]},{"k":"beisong","y":1007,"t":"辽圣宗营建中京大定府；宋辽沿边广设榷场互市","site":"中京大定府（宁城）","c":[119.3,41.6]},{"k":"beisong","y":1014,"t":"宋真宗升宋州应天府为南京陪都","site":"南京应天府（商丘）","c":[115.65,34.41]},{"k":"beisong","y":1023,"t":"成都设益州交子务，发行世界最早官方纸币“交子”","site":"成都","c":[104.07,30.57]},{"k":"beisong","y":1038,"t":"元昊于兴庆府称帝建大夏（西夏）","site":"兴庆府","c":[106.27,38.47]},{"k":"beisong","y":1041,"t":"好水川之战：西夏元昊设伏歼灭任福主力，震动宋廷","site":"好水川（隆德）","c":[106.12,35.62]},{"k":"beisong","y":1042,"t":"宋辽达成“重熙增币”；宋仁宗建大名府为北京陪都以备御辽","site":"北京大名府","c":[115.15,36.28]},{"k":"beisong","y":1043,"t":"范仲淹、富弼主持推行“庆历新政”","site":"开封","c":[114.31,34.8]},{"k":"beisong","y":1044,"t":"宋夏订立“庆历和议”，元昊称臣、北宋岁赐银绢茶","site":"兴庆府","c":[106.27,38.47]},{"k":"beisong","y":1048,"t":"黄河于澶州商胡埽决口北流，东汉以来王景故道废弃","site":"澶州（濮阳）","c":[114.98,35.72]},{"k":"beisong","y":1057,"t":"欧阳修主持嘉祐二年贡举，苏轼、苏辙、曾巩、张载、程颢同榜登科","site":"开封","c":[114.35,34.79]},{"k":"beisong","y":1069,"t":"宋神宗任用王安石推行熙宁变法","site":"开封","c":[114.31,34.8]},{"k":"beisong","y":1072,"t":"王韶熙河开边，收复熙、河、洮、岷等六州，新置熙河路","site":"熙州 · 河州","c":[103.2,35.6]},{"k":"beisong","y":1084,"t":"司马光历时十九年编成编年体通史巨著《资治通鉴》进呈宋神宗","site":"开封","c":[114.35,34.79]},{"k":"beisong","y":1085,"t":"高太后垂帘起用司马光尽废新法（元祐更化），党争激化","site":"开封","c":[114.35,34.79]},{"k":"beisong","y":1104,"t":"王厚、童贯发起“河湟开边”，收复青唐置西宁州","site":"西宁州（青唐）","c":[101.78,36.62]},{"k":"beisong","y":1105,"t":"宋徽宗任蔡京设应奉局与苏杭造作局，大兴“花石纲”劳民伤财","site":"开封 · 苏州","c":[114.35,34.79]},{"k":"beisong","y":1115,"t":"完颜阿骨打在会宁称帝建金，攻取辽东与上京","site":"会宁府（阿城）","c":[126.97,45.54]},{"k":"beisong","y":1120,"t":"北宋遣马政、赵良嗣自登州泛海使金，订立“海上之盟”约夹攻辽朝","site":"登州（蓬莱）","c":[120.75,37.8]},{"k":"beisong","y":1121,"t":"方腊江南起义攻陷杭州震动东南，童贯率北伐军南下讨平","site":"睦州 · 杭州","c":[120.15,30.25]},{"k":"beisong","y":1123,"t":"金依海上之盟交割燕京六州空城，北宋置燕山府路","site":"燕山府（北京）","c":[116.4,39.9]},{"k":"beisong","y":1125,"t":"完颜娄室俘辽天祚帝，金朝灭辽","site":"应州","c":[113.3,40.5]},{"k":"beisong","y":1127,"t":"靖康之变：金军二围东京攻陷汴梁，掳宋徽宗、钦宗二帝北去，北宋亡","site":"开封","c":[114.31,34.8]},{"k":"nansong","y":1127,"t":"赵构即位于南京应天府，南宋开始","site":"南京应天府","c":[115.65,34.42]},{"k":"nansong","y":1129,"t":"苗刘兵变：苗傅、刘正彦于杭州逼高宗禅位，韩世忠平叛","site":"杭州","c":[120.15,30.27]},{"k":"nansong","y":1130,"t":"韩世忠黄天荡阻击金兀术水军","site":"黄天荡（镇江）","c":[119.45,32.2]},{"k":"nansong","y":1134,"t":"岳飞挥师北伐收复襄阳、随、郢、唐、邓、信阳六郡","site":"襄阳府","c":[112.14,32.01]},{"k":"nansong","y":1138,"t":"宋高宗赵构结束巡幸，正式以临安府为行在，秦桧复相主持议和","site":"临安（杭州）","c":[120.15,30.27]},{"k":"nansong","y":1140,"t":"岳飞北伐，郾城、颍昌大捷，进兵朱仙镇","site":"郾城 · 朱仙镇","c":[114.02,33.58]},{"k":"nansong","y":1141,"t":"秦桧构陷冤杀岳武穆，宋金订立《绍兴和议》，划淮河—大散关为界","site":"淮河一线","c":[116.5,33.2]},{"k":"nansong","y":1153,"t":"金海陵王完颜亮自上京迁都燕京，改名中都大兴府","site":"中都大兴府（北京）","c":[116.4,39.9]},{"k":"nansong","y":1161,"t":"金海陵王南侵，虞允文采石矶大捷","site":"采石（马鞍山）","c":[118.46,31.66]},{"k":"nansong","y":1163,"t":"宋孝宗隆兴北伐，次年订立隆兴和议","site":"宿州 · 符离","c":[116.98,33.63]},{"k":"nansong","y":1175,"t":"南宋乾淳之治与金大定之治对峙；朱熹陆九渊鹅湖之会","site":"临安 · 鹅湖（上饶）","c":[117.85,28.29]},{"k":"nansong","y":1194,"t":"绍熙内禅赵汝愚拥立宋宁宗；同年黄河阳武决口夺泗入淮","site":"临安 · 阳武 · 淮安","c":[117.18,34.26]},{"k":"nansong","y":1197,"t":"韩侂胄指斥朱熹理学为“伪学”并列庆元党籍五十余人，史称庆元党禁","site":"临安","c":[120.17,30.25]},{"k":"nansong","y":1206,"t":"铁木真相继攻灭克烈、乃蛮等部统一漠北草原，于斡难河源称成吉思汗","site":"斡难河源","c":[110.5,48.5]},{"k":"nansong","y":1207,"t":"韩侂胄“开禧北伐”失利被诛，次年宋金订立《嘉定和议》","site":"临安","c":[120.15,30.25]},{"k":"nansong","y":1215,"t":"金宣宗上年迁都汴京，蒙古遂陷中都，河北、辽东相继失守","site":"中都 · 汴京","c":[116.4,39.9]},{"k":"nansong","y":1227,"t":"成吉思汗六盘山病逝，蒙古灭西夏","site":"六盘山 · 兴庆府","c":[106.27,38.47]},{"k":"nansong","y":1234,"t":"宋蒙联军蔡州灭金；宋军“端平入洛”溃败，宋蒙战争爆发","site":"蔡州 · 开封府","c":[114.35,34.79]},{"k":"nansong","y":1235,"t":"窝阔台汗分兵三路全面伐宋，川陕、荆襄、江淮战火延烧","site":"襄阳 · 成都 · 阳平关","c":[106.05,33.05]},{"k":"nansong","y":1247,"t":"凉州会盟：萨迦班智达与蒙古阔端会谈，吐蕃正式归附","site":"凉州（武威）","c":[102.64,37.93]},{"k":"nansong","y":1253,"t":"忽必烈率蒙军渡金沙江平定大理国","site":"大理","c":[100.2,25.6]},{"k":"nansong","y":1259,"t":"钓鱼城之战，蒙哥汗战死城下","site":"钓鱼城（合川）","c":[106.28,30.03]},{"k":"nansong","y":1263,"t":"南宋权相贾似道于两浙强行推开“公田法”抑买民田，东南离心","site":"临安","c":[120.17,30.25]},{"k":"nansong","y":1264,"t":"忽必烈设总制院（后改宣政院），统辖吐蕃政教事务","site":"大都 · 萨迦","c":[88.02,28.9]},{"k":"nansong","y":1271,"t":"忽必烈击败幼弟阿里不哥争位后，采《易经》“大哉乾元”改国号为大元","site":"大都","c":[116.4,39.9]},{"k":"nansong","y":1273,"t":"吕文焕力竭降元，襄阳苦守六年陷落","site":"襄阳","c":[112.15,32.0]},{"k":"nansong","y":1275,"t":"马可·波罗随元廷南返冬都大都，开启旅华十七载见闻","site":"大都","c":[116.4,39.9]},{"k":"nansong","y":1276,"t":"伯颜率元军入临安，恭帝出降；元云南行省定治中庆路","site":"临安 · 中庆（昆明）","c":[120.15,30.27]},{"k":"nansong","y":1277,"t":"元军南下连陷闽广州郡，张世杰等奉宋端宗航海南迁，次年至碙洲","site":"福州 · 碙洲","c":[119.3,26.08]},{"k":"nansong","y":1279,"t":"陆秀夫等奉宋室退保闽广，崖山海战张世杰覆师，陆秀夫负帝投海宋亡","site":"崖山","c":[113.1,22.3]},{"k":"yuan","y":1279,"t":"张弘范于崖山海战灭南宋，元朝统一全国","site":"崖山","c":[113.1,22.3]},{"k":"yuan","y":1281,"t":"元廷置澎湖巡检司管辖澎湖与琉球，并第二次东征日本","site":"澎湖 · 泉州","c":[119.58,23.57]},{"k":"yuan","y":1283,"t":"元廷采纳朱清、张瑄议开辟江南刘家港至直沽海上漕运航线","site":"太仓 · 直沽","c":[121.1,31.45]},{"k":"yuan","y":1287,"t":"忽必烈亲征平定辽东乃颜之乱，设辽阳行省","site":"辽阳","c":[123.24,41.27]},{"k":"yuan","y":1288,"t":"元廷设宣政院掌佛教与吐蕃事务，西藏纳入中央管辖","site":"萨迦","c":[88.02,28.9]},{"k":"yuan","y":1293,"t":"元世祖忽必烈命郭守敬开凿通惠河，京杭大运河全线贯通","site":"会通河（临清）","c":[115.7,36.85]},{"k":"yuan","y":1295,"t":"元成宗即位诏尊孔子、停征日本与安南，整饬吏治开启大德守成","site":"大都","c":[116.39,39.92]},{"k":"yuan","y":1307,"t":"元武宗置和林行省（后改岭北行省），中书省与诸行省行政格局定型","site":"大都 · 和林","c":[116.4,39.9]},{"k":"yuan","y":1313,"t":"元仁宗诏复科举，以程朱理学取士，延续至清末","site":"大都","c":[116.39,39.92]},{"k":"yuan","y":1323,"t":"南坡之变：铁失于上都南坡行帐弑元英宗与丞相拜住","site":"上都（多伦）","c":[116.18,42.15]},{"k":"yuan","y":1328,"t":"两都之战（天历之变）：燕铁木儿拥元文宗击败上都天顺帝","site":"大都 · 上都","c":[116.4,39.9]},{"k":"yuan","y":1341,"t":"元顺帝任脱脱为相改弦更张，恢复科举并诏修宋、辽、金三史","site":"大都","c":[116.39,39.92]},{"k":"yuan","y":1344,"t":"黄河于曹县白茅堤大决口泛滥，元廷命贾鲁治河征发民夫","site":"白茅堤（曹县）","c":[115.54,34.59]},{"k":"yuan","y":1351,"t":"韩山童、刘福通于颍州发动红巾军起义，徐寿辉于蕲水称帝建天完","site":"颍州","c":[115.8,32.9]},{"k":"yuan","y":1354,"t":"高邮之战：脱脱围张士诚，临阵被罢，元军百万溃散","site":"高邮","c":[119.45,32.78]},{"k":"yuan","y":1355,"t":"刘福通迎韩林儿于亳州称帝，建国号大宋（改元龙凤）","site":"亳州","c":[115.78,33.87]},{"k":"yuan","y":1356,"t":"朱元璋攻克集庆路改置应天府；张士诚渡江定都平江","site":"集庆（南京）","c":[118.8,32.06]},{"k":"yuan","y":1358,"t":"红巾军三路北伐，中路关先生攻破上都，焚毁宫阙","site":"上都","c":[116.18,42.36]},{"k":"yuan","y":1360,"t":"陈友谅于采石杀徐寿辉称帝，建国号汉，率水师东攻应天败于龙湾","site":"采石 · 应天","c":[118.5,31.57]},{"k":"yuan","y":1363,"t":"鄱阳湖水战朱元璋大败陈友谅；张士诚称吴王、明玉珍于重庆称帝建夏","site":"鄱阳湖","c":[116.15,29.18]},{"k":"yuan","y":1367,"t":"朱元璋攻灭张士诚统一江南，命徐达、常遇春誓师北伐","site":"应天 · 平江","c":[118.8,32.06]},{"k":"yuan","y":1368,"t":"明大将军徐达、常遇春攻克大都，元顺帝北走上都，元亡","site":"大都（北京）","c":[116.39,39.92]},{"k":"ming","y":1368,"t":"朱元璋于应天称帝建明；徐达北伐克大都，元廷北迁","site":"应天 · 大都","c":[118.8,32.06]},{"k":"ming","y":1369,"t":"常遇春克元上都，徐达定陕西，北元退居漠北","site":"开平（上都） · 西安","c":[116.18,42.36]},{"k":"ming","y":1371,"t":"汤和、傅友德分道伐蜀，灭明夏政权平定四川","site":"重庆 · 成都","c":[104.07,30.57]},{"k":"ming","y":1380,"t":"明太祖兴胡惟庸案诛权臣，罢中书省、永废丞相制","site":"应天","c":[118.8,32.06]},{"k":"ming","y":1382,"t":"傅友德、蓝玉、沐英率军平定云南元梁王与大理段氏","site":"云南府（昆明）","c":[102.83,24.88]},{"k":"ming","y":1388,"t":"冯胜北征金山降纳哈出（1387年）；蓝玉捕鱼儿海破北元","site":"金山 · 捕鱼儿海","c":[117.8,47.8]},{"k":"ming","y":1393,"t":"蓝玉案株连一万五千人，明初开国功臣宿将殆尽","site":"应天（南京）","c":[118.8,32.06]},{"k":"ming","y":1399,"t":"燕王朱棣于北平起兵发动“靖难之役”","site":"北平","c":[116.4,39.9]},{"k":"ming","y":1402,"t":"靖难军破南京朱棣即位为明成祖，选解缙等入值文渊阁创内阁制","site":"应天（南京）","c":[118.8,32.06]},{"k":"ming","y":1405,"t":"郑和率宝船队自刘家港首次下西洋","site":"刘家港（太仓）","c":[121.1,31.5]},{"k":"ming","y":1407,"t":"明军平安南设交趾布政司；1409年设奴儿干都司","site":"交趾","c":[105.85,21.03]},{"k":"ming","y":1408,"t":"解缙、姚广孝等历时五年编成《永乐大典》二万二千八百余卷","site":"应天","c":[118.8,32.06]},{"k":"ming","y":1413,"t":"明成祖废思州、思南宣慰司，置贵州承宣布政使司定十三行省","site":"贵阳","c":[106.71,26.57]},{"k":"ming","y":1421,"t":"明成祖迁都北京，以南京为留都；1420年设东厂，与锦衣卫称厂卫","site":"北京","c":[116.4,39.9]},{"k":"ming","y":1427,"t":"明宣宗罢交趾布政使司撤军弃安南，黎利旋建后黎朝","site":"交趾（河内）","c":[105.85,21.03]},{"k":"ming","y":1433,"t":"郑和末次下西洋，此后官方远航停罢","site":"长乐（福州）","c":[119.5,25.95]},{"k":"ming","y":1442,"t":"明廷始筑辽东边墙，防御朵颜三卫与女真","site":"辽阳 · 广宁","c":[122.2,42.1]},{"k":"ming","y":1449,"t":"土木堡之变：瓦剌也先大破明军，俘明英宗","site":"土木堡","c":[115.5,40.4]},{"k":"ming","y":1457,"t":"夺门之变：石亨、徐有贞迎明英宗自南宫复辟，于谦遇害","site":"北京","c":[116.4,39.9]},{"k":"ming","y":1474,"t":"余子俊奏筑延绥边墙，明代九边长城防线成型","site":"延绥镇（榆林）","c":[109.73,38.28]},{"k":"ming","y":1479,"t":"汪直、朱永会同朝鲜军再征建州女真","site":"北京 · 赫图阿拉","c":[124.75,41.73]},{"k":"ming","y":1494,"t":"刘大夏于黄陵岗塞河筑太行堤，断黄河北流成“河夺淮”定局","site":"黄陵岗（兰考）","c":[114.85,34.88]},{"k":"ming","y":1508,"t":"王守仁贬谪贵州修文“龙场悟道”，创立知行合一心学","site":"龙场（修文）","c":[106.59,26.84]},{"k":"ming","y":1513,"t":"吐鲁番满速儿攻占哈密卫，关西诸卫渐次内迁","site":"哈密卫","c":[93.51,42.82]},{"k":"ming","y":1519,"t":"王阳明督兵三十五日平定江西南昌宁王朱宸濠之乱","site":"南昌府","c":[115.89,28.68]},{"k":"ming","y":1524,"t":"大礼议之争：嘉靖帝于左顺门廷杖百官，皇权压倒内阁","site":"北京","c":[116.4,39.9]},{"k":"ming","y":1542,"t":"壬寅宫变：杨金英等宫女谋缢嘉靖帝未遂，帝移居西苑","site":"北京","c":[116.4,39.92]},{"k":"ming","y":1550,"t":"庚戌之变：鞑靼俺答汗因请开贡市遭拒，率骑破古北口兵临北京城下","site":"北京","c":[116.4,39.9]},{"k":"ming","y":1561,"t":"戚继光率戚家军九战九捷，平定台州倭患","site":"台州","c":[121.4,28.65]},{"k":"ming","y":1567,"t":"明廷实行“隆庆开关”，于福建漳州月港开放海外贸易","site":"月港（漳州）","c":[117.65,24.51]},{"k":"ming","y":1571,"t":"隆庆和议：明廷封俺答汗为顺义王，于大同得胜堡开互市","site":"大同","c":[113.3,40.3]},{"k":"ming","y":1581,"t":"张居正清丈全国田亩，推行“一条鞭法”","site":"北京","c":[116.4,39.9]},{"k":"ming","y":1592,"t":"万历朝鲜之役：明军入朝抗击丰臣秀吉日军","site":"平壤","c":[125.75,39.03]},{"k":"ming","y":1600,"t":"李化龙平定播州杨应龙之乱，“改土归流”分置遵义、平越二府","site":"播州（遵义）","c":[106.82,27.81]},{"k":"ming","y":1616,"t":"努尔哈赤于赫图阿拉称汗，建立后金","site":"赫图阿拉","c":[124.8,41.7]},{"k":"ming","y":1619,"t":"萨尔浒之战：努尔哈赤各个击破明军四路大军","site":"萨尔浒","c":[124.1,41.9]},{"k":"ming","y":1621,"t":"沈辽之战：努尔哈赤连克沈阳、辽阳，后金迁都辽阳","site":"辽阳","c":[123.17,41.27]},{"k":"ming","y":1624,"t":"杨涟疏参魏忠贤二十四大罪，阉党兴诏狱残害东林党人，朝政糜烂","site":"北京","c":[116.39,39.92]},{"k":"ming","y":1626,"t":"宁远大捷：袁崇焕凭孤城红夷大炮重创后金努尔哈赤","site":"宁远（兴城）","c":[120.72,40.62]},{"k":"ming","y":1627,"t":"澄城王二起事，陕北民变揭开明末农民战争序幕","site":"米脂","c":[110.2,37.75]},{"k":"ming","y":1636,"t":"皇太极在盛京称帝，改国号“大清”","site":"盛京（沈阳）","c":[123.43,41.8]},{"k":"ming","y":1642,"t":"松锦大战：皇太极围点打援击溃洪承畴十三万明军，关外防线尽失","site":"松山 · 锦州","c":[121.13,41.02]},{"k":"ming","y":1643,"t":"李自成破潼关入西安，张献忠据武昌称大西王","site":"西安 · 武昌","c":[108.94,34.34]},{"k":"ming","y":1644,"t":"李自成破北京，明亡；清军入关","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1644,"t":"山海关总兵吴三桂降清开关，多尔衮率清军大败李自成大顺军，定都北京","site":"山海关","c":[119.75,40.0]},{"k":"qing","y":1645,"t":"清军破扬州、南京，弘光政权覆灭；颁剃发令，江南抗清","site":"南京","c":[118.78,32.06]},{"k":"qing","y":1661,"t":"郑成功横渡鹿耳门驱逐荷兰殖民者，收复台湾设承天府","site":"承天府（台南）","c":[120.21,23.0]},{"k":"qing","y":1662,"t":"吴三桂于昆明杀南明永历帝，李定国病逝，南明大陆抗清终结","site":"云南府（昆明）","c":[102.83,24.88]},{"k":"qing","y":1669,"t":"康熙帝擒专权辅臣鳌拜，辅政体制终结，始掌实权","site":"北京","c":[116.39,39.92]},{"k":"qing","y":1673,"t":"康熙帝下旨撤藩，吴三桂于云南起兵反清，三藩之乱爆发","site":"昆明 · 衡州","c":[102.7,25.05]},{"k":"qing","y":1681,"t":"清军攻克昆明，康熙帝彻底平定三藩之乱","site":"昆明","c":[102.7,25.05]},{"k":"qing","y":1683,"t":"康熙帝命施琅于澎湖大破明郑水师，郑克塽出降，次年设台湾府","site":"台湾府（台南）","c":[120.2,23.0]},{"k":"qing","y":1685,"t":"康熙命彭春、萨布素围攻雅克萨，俄军出降撤离","site":"雅克萨","c":[124.07,53.38]},{"k":"qing","y":1689,"t":"康熙帝遣索额图与沙俄订立《尼布楚条约》，划定中俄东段边界","site":"尼布楚","c":[116.5,51.95]},{"k":"qing","y":1691,"t":"多伦会盟，喀尔喀蒙古内附","site":"多伦","c":[116.5,42.2]},{"k":"qing","y":1696,"t":"康熙帝三次亲征漠北，昭莫多之战大破准噶尔部噶尔丹主力","site":"昭莫多（乌兰巴托）","c":[106.91,47.71]},{"k":"qing","y":1720,"t":"康熙帝遣清军驱逐准噶尔军，护送七世达赖入藏，西藏定局","site":"拉萨","c":[91.11,29.65]},{"k":"qing","y":1722,"t":"康熙帝卒，雍正帝即位，开启摊丁入亩与西南改土归流","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1724,"t":"年羹尧平青海罗卜藏丹津","site":"西宁","c":[101.78,36.62]},{"k":"qing","y":1727,"t":"清廷始设驻藏大臣督办藏务；中俄签订《恰克图条约》","site":"拉萨","c":[91.11,29.65]},{"k":"qing","y":1729,"t":"雍正帝设军机房（后称军机处），皇权空前集中","site":"北京","c":[116.39,39.92]},{"k":"qing","y":1735,"t":"乾隆帝即位，设办理苗疆事务、经略西北准部","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1755,"t":"乾隆帝命清军两路出师西域直抵伊犁，攻灭准噶尔汗国并俘达瓦齐","site":"伊犁（惠远）","c":[81.3,43.9]},{"k":"qing","y":1757,"t":"乾隆帝限令西洋商船只许广州一口通商，十三行专营","site":"广州","c":[113.26,23.12]},{"k":"qing","y":1759,"t":"清军平定大小和卓，天山南北尽入版图；三年后设伊犁将军","site":"伊犁","c":[81.3,43.9]},{"k":"qing","y":1771,"t":"渥巴锡率土尔扈特部自伏尔加河万里东归","site":"伊犁 · 承德","c":[81.32,43.92]},{"k":"qing","y":1773,"t":"乾隆帝开四库全书馆编纂《四库全书》，同时借修书屡兴文字狱","site":"北京","c":[116.39,39.92]},{"k":"qing","y":1787,"t":"福康安率军渡海平定台湾林爽文起义，乾隆赐改诸罗县为“嘉义”","site":"嘉义（诸罗）","c":[120.45,23.48]},{"k":"qing","y":1792,"t":"福康安击退廓尔喀，颁《钦定藏内善后章程》与金瓶掣签制","site":"拉萨","c":[91.11,29.65]},{"k":"qing","y":1793,"t":"英使马戛尔尼于承德觐见乾隆帝请开商埠遭拒","site":"承德（热河）","c":[117.94,40.99]},{"k":"qing","y":1796,"t":"太上皇乾隆禅位嘉庆帝；川楚白莲教起义爆发","site":"北京 · 襄阳","c":[112.12,32.01]},{"k":"qing","y":1799,"t":"乾隆崩后嘉庆帝亲政，迅雷赐死贪墨权臣和珅，清廷由盛转衰","site":"北京","c":[116.39,39.92]},{"k":"qing","y":1813,"t":"癸酉之变：天理教林清攻入紫禁城隆宗门，皇子绵宁御敌","site":"北京","c":[116.4,39.92]},{"k":"qing","y":1826,"t":"张格尔之乱攻陷喀什噶尔，长龄率军西征平定","site":"喀什噶尔（喀什）","c":[76.08,39.47]},{"k":"qing","y":1839,"t":"林则徐于广东虎门海滩当众销毁鸦片两万余箱，虎门销烟","site":"虎门（东莞）","c":[113.67,22.82]},{"k":"qing","y":1840,"t":"英军封锁珠江口北犯，第一次鸦片战争爆发","site":"虎门","c":[113.65,22.8]},{"k":"qing","y":1842,"t":"《南京条约》签订：割让香港岛，开五口通商","site":"江宁（南京）","c":[118.78,32.06]},{"k":"qing","y":1851,"t":"洪秀全发动太平天国金田起义（1853年定都天京，据长江中下游）","site":"金田 · 江宁","c":[110.08,23.53]},{"k":"qing","y":1855,"t":"黄河于兰阳铜瓦厢决口夺大清河入渤海，奠定现代走向","site":"兰阳（兰考）","c":[114.82,34.92]},{"k":"qing","y":1856,"t":"天京事变：杨韦内讧血洗天京，石达开出走，太平天国转衰","site":"天京（南京）","c":[118.8,32.06]},{"k":"qing","y":1858,"t":"沙俄迫签《瑷珲条约》，割占黑龙江以北外兴安岭以南","site":"瑷珲（黑河）","c":[127.37,50.17]},{"k":"qing","y":1860,"t":"英法联军攻占北京、火烧圆明园；签《北京条约》割外东北","site":"北京","c":[116.3,40.01]},{"k":"qing","y":1861,"t":"辛酉政变：慈禧、慈安联结恭亲王奕訢罢顾命八大臣，诛肃顺垂帘","site":"北京 · 承德","c":[116.4,39.9]},{"k":"qing","y":1864,"t":"湘军攻陷天京，太平天国覆灭；沙俄迫签《勘分西北界约记》","site":"天京（江宁）","c":[118.8,32.06]},{"k":"qing","y":1865,"t":"曾国藩、李鸿章创办江南制造总局，洋务运动兴起","site":"上海","c":[121.47,31.23]},{"k":"qing","y":1876,"t":"左宗棠督师西征平定阿古柏，收复新疆（1884年建省）","site":"迪化（乌鲁木齐）","c":[87.62,43.83]},{"k":"qing","y":1881,"t":"曾纪泽使俄订立《中俄伊犁条约》，收复伊犁九城大部","site":"伊犁（霍尔果斯）","c":[80.44,44.2]},{"k":"qing","y":1885,"t":"老将冯子材率军于镇南关大捷重创法军并克谅山，扭转中法战局","site":"镇南关（广西凭祥）","c":[106.75,21.97]},{"k":"qing","y":1887,"t":"台湾正式建省，刘铭传任首任巡抚，筑铁路、设电报","site":"台北","c":[121.51,25.04]},{"k":"qing","y":1894,"t":"甲午战争爆发；黄海海战邓世昌与“致远”舰同沉","site":"黄海大东沟","c":[123.6,39.65]},{"k":"qing","y":1895,"t":"清廷甲午战败，遣李鸿章赴日签订《马关条约》，割让台湾、澎湖","site":"台湾府（台南）","c":[120.21,23.0]},{"k":"qing","y":1898,"t":"百日维新与戊戌政变慈禧囚光绪；列强强租胶州湾、旅大与新界","site":"北京 · 胶州湾","c":[120.38,36.07]},{"k":"qing","y":1900,"t":"八国联军占北京，慈禧挟光绪奔西安；东南督抚行东南互保","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1901,"t":"清廷命奕劻、李鸿章与十一国签订《辛丑条约》，赔款四亿五千万两","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1905,"t":"清廷废除科举，延续一千三百年的取士制度终结","site":"北京","c":[116.4,39.9]},{"k":"qing","y":1908,"t":"清廷颁布《钦定宪法大纲》行预备立宪；光绪帝与慈禧太后相继崩逝","site":"北京","c":[116.39,39.92]},{"k":"qing","y":1911,"t":"武昌起义爆发，各省响应开启辛亥革命","site":"武昌","c":[114.3,30.55]},{"k":"roc","y":1912,"t":"孙中山于南京就职建中华民国；清帝溥仪退位，二千年帝制终结","site":"南京 · 北京","c":[118.8,32.06]},{"k":"roc","y":1915,"t":"蔡锷在云南起义，发起讨袁护国战争","site":"昆明","c":[102.83,24.88]},{"k":"roc","y":1916,"t":"袁世凯病逝，北洋集团分裂为皖、直、奉系，南北军阀割据","site":"北京 · 广州","c":[116.4,39.9]},{"k":"roc","y":1919,"t":"巴黎和会外交失利，北京爆发五四运动","site":"北京","c":[116.4,39.9]},{"k":"roc","y":1920,"t":"直皖战争爆发，曹锟、吴佩孚直系击败段祺瑞皖系控制北京","site":"涿州 · 北京","c":[115.97,39.48]},{"k":"roc","y":1921,"t":"中国共产党第一次全国代表大会召开","site":"上海 · 嘉兴","c":[121.47,31.23]},{"k":"roc","y":1924,"t":"国共第一次合作，黄埔军校在广州创办","site":"广州","c":[113.43,23.09]},{"k":"roc","y":1926,"t":"国民革命军自广州誓师北伐，攻克武昌、南昌","site":"广州 · 武昌","c":[114.31,30.59]},{"k":"roc","y":1928,"t":"国民革命军北伐完成，张学良东北易帜，南京国民政府形式统一","site":"南京","c":[118.8,32.06]},{"k":"roc","y":1931,"t":"日本关东军袭占沈阳，发动九一八事变","site":"沈阳","c":[123.43,41.8]},{"k":"roc","y":1932,"t":"日本扶植溥仪在长春建伪“满洲国”，东北沦陷十四载","site":"新京（长春）","c":[125.32,43.88]},{"k":"roc","y":1935,"t":"红军长征途中召开遵义会议，次年会师陕甘","site":"遵义","c":[106.92,27.7]},{"k":"roc","y":1936,"t":"张学良、杨虎城发动西安事变，促成联共抗日","site":"西安","c":[108.94,34.34]},{"k":"roc","y":1937,"t":"七七事变全面抗战爆发；淞沪会战后国民政府西迁重庆，南京陷落","site":"卢沟桥 · 上海 · 重庆","c":[116.21,39.85]},{"k":"roc","y":1938,"t":"台儿庄大捷与武汉会战，抗战进入相持阶段","site":"台儿庄 · 武汉","c":[117.73,34.56]},{"k":"roc","y":1940,"t":"彭德怀指挥八路军发动“百团大战”，破袭正太铁路与华北交通线","site":"阳泉 · 太原","c":[113.58,37.86]},{"k":"roc","y":1942,"t":"第三次长沙会战告捷；中国远征军入缅作战失利，退守怒江","site":"长沙 · 保山","c":[112.94,28.23]},{"k":"roc","y":1945,"t":"抗日战争胜利，中国正式收回台湾全岛与澎湖列岛","site":"台北 · 南京","c":[121.51,25.04]},{"k":"roc","y":1946,"t":"外蒙古独立公投，当时的中国国民政府承认其独立","site":"库伦（乌兰巴托）","c":[106.91,47.92]},{"k":"roc","y":1948,"t":"辽沈、淮海、平津三大战役展开","site":"锦州 · 徐州 · 北平","c":[117.2,34.26]},{"k":"prc","y":1949,"t":"毛泽东于天安门宣告中华人民共和国成立","site":"北京","c":[116.401,39.901]},{"k":"prc","y":1951,"t":"中央政府与西藏地方签订《十七条协议》，西藏和平解放","site":"拉萨","c":[91.111,29.651]},{"k":"prc","y":1964,"t":"中国第一颗原子弹在罗布泊成功爆炸","site":"罗布泊","c":[89.901,40.801]},{"k":"prc","y":1971,"t":"第26届联大通过第2758号决议，中华人民共和国恢复合法席位","site":"北京","c":[116.401,39.901]},{"k":"prc","y":1978,"t":"中共十一届三中全会召开，开启改革开放","site":"北京","c":[116.401,39.901]},{"k":"prc","y":1980,"t":"中央决定设立深圳、珠海、汕头、厦门四大经济特区","site":"深圳","c":[114.061,22.541]},{"k":"prc","y":1990,"t":"中央宣布开发开放上海浦东新区","site":"上海","c":[121.501,31.241]},{"k":"prc","y":1997,"t":"中国对香港恢复行使主权，香港回归祖国","site":"香港","c":[114.171,22.301]},{"k":"prc","y":1999,"t":"中国对澳门恢复行使主权，澳门回归祖国","site":"澳门","c":[113.551,22.201]},{"k":"prc","y":2001,"t":"中国正式加入世界贸易组织（WTO）；青藏铁路开工","site":"北京 · 拉萨","c":[116.401,39.901]},{"k":"prc","y":2008,"t":"第29届夏季奥林匹克运动会于北京举行","site":"北京","c":[116.401,39.901]},{"k":"prc","y":2010,"t":"上海举办2010年世界博览会","site":"上海","c":[121.471,31.231]}],"events":{"zhanguo":[{"y":-403,"t":"周威烈王命韩、赵、魏为诸侯（三家分晋）","src":[["资治通鉴",["卷1"]]]},{"y":-386,"t":"周安王册命田和为齐侯，田氏代齐，七雄形成"},{"y":-356,"t":"秦孝公任商鞅变法强秦；前350年迁都咸阳"},{"y":-341,"t":"马陵之战孙膑破庞涓；前340年商鞅俘公子卬，收河西部分失地","src":[["史记",["卷65","卷68"]]]},{"y":-306,"t":"楚怀王发兵灭越，尽取旧吴之地，东扩至海"},{"y":-260,"t":"长平之战：赵纳韩上党、易将赵括“纸上谈兵”，白起坑杀赵卒四十万","src":[["史记",["卷73","卷81"]],["资治通鉴",["卷5"]]]},{"y":-241,"t":"五国最后合纵攻秦败于蕞；楚畏秦自陈东迁寿春"},{"y":-222,"t":"王贲灭燕与代，王翦定江南置会稽郡，唯余齐国"}],"qin":[{"y":-221,"t":"王贲受齐王建降，秦王嬴政统一六国称始皇帝，行郡县、书同文车同轨","src":[["史记",["卷6"]]]},{"y":-215,"t":"蒙恬北击匈奴收复河套，其后数年连筑长城","src":[["史记",["卷6","卷88"]],["资治通鉴",["卷7"]]]},{"y":-213,"t":"秦始皇采李斯议下“焚书令”，次年于咸阳坑杀方士儒生","src":[["史记",["卷6"]]]},{"y":-212,"t":"蒙恬奉诏修筑秦直道（九原至云阳）","src":[["史记",["卷6","卷88"]],["资治通鉴",["卷7"]]]},{"y":-209,"t":"陈胜吴广大泽乡起义建张楚；武臣、韩广、田儋相继复立赵、燕、齐","src":[["史记",["卷48"]]]},{"y":-207,"t":"项羽巨鹿之战破釜沉舟；南海尉赵佗绝秦道，据南海郡自守","src":[["史记",["卷7","卷16","卷113"]],["资治通鉴",["卷12"]]]},{"y":-206,"t":"子婴降刘邦，秦亡；鸿门宴后项羽分封十八诸侯，楚汉争霸开启","src":[["史记",["卷7","卷8"]],["汉书",["卷1上"]],["资治通鉴",["卷9"]]]},{"y":-203,"t":"楚汉久持后“鸿沟议和”中分天下，刘邦旋毁约东追项羽","src":[["史记",["卷7"]],["资治通鉴",["卷10","卷11"]]]}],"xihan":[{"y":-202,"t":"韩信等垓下十面埋伏灭项羽，汉高祖刘邦称帝，旋都关中"},{"y":-200,"t":"汉高祖亲征匈奴困于白登，汉初遂行和亲之策"},{"y":-138,"t":"张骞出使西域，凿空丝绸之路"},{"y":-127,"t":"卫青收复河套置朔方郡；主父偃献《推恩令》削弱诸侯"},{"y":-118,"t":"汉武帝改铸五铢钱、推行盐铁官营，继行均输平准，财权收归中央"},{"y":-81,"t":"苏武持节十九载白发归汉；汉昭帝召集盐铁会议辩论国策"},{"y":-25,"t":"西域都护段会宗复入乌孙平定内乱，安辑葱岭以西诸国"},{"y":24,"t":"更始帝刘玄入都长安；刘秀以大司马北渡独立经略河北，拔邯郸诛王郎"}],"donghan":[{"y":25,"t":"赤眉军入长安覆灭更始政权；萧王刘秀于鄗城称帝兴复汉室，定都洛阳"},{"y":36,"t":"吴汉攻克成都灭公孙述，光武帝刘秀统一全国"},{"y":89,"t":"窦宪破北匈奴于稽落山，登燕然山勒石记功"},{"y":144,"t":"护羌校尉赵冲战殁，西羌大乱席卷关陇；汉顺帝崩，梁冀专权"},{"y":196,"t":"曹操迎汉献帝都许，挟天子以令诸侯；始兴屯田"},{"y":200,"t":"官渡之战：曹操奇袭乌巢焚粮，大破袁绍主力；孙策遇刺，孙权继立"},{"y":208,"t":"赤壁之战，孙刘联军破曹，刘备据有荆州"},{"y":219,"t":"刘备于沔阳自立为汉中王；冬吕蒙白衣渡江袭荆州，关羽败亡"}],"sanguo":[{"y":220,"t":"魏王曹操病逝；曹丕采陈群议行九品官人法，旋迫汉献帝禅让建曹魏","src":[["三国志",["卷1","卷2","卷22"]],["资治通鉴",["卷69"]]]},{"y":223,"t":"刘备病逝永安白帝城，临终托孤于丞相诸葛亮","src":[["三国志",["卷32","卷35"]],["资治通鉴",["卷70"]]]},{"y":229,"t":"吴王孙权于武昌称帝建国号吴，旋东迁建业，三国鼎立定型","src":[["三国志",["卷47"]],["资治通鉴",["卷71"]]]},{"y":230,"t":"孙权遣卫温、诸葛直率万人航海至夷洲","src":[["三国志",["卷47"]],["资治通鉴",["卷71","卷72"]]]},{"y":244,"t":"兴势之战：王平据险拒退曹爽伐蜀大军；毌丘俭东征高句丽克丸都","src":[["三国志",["卷4","卷9","卷28","卷43"]],["资治通鉴",["卷74"]]]},{"y":260,"t":"甘露之变：魏帝曹髦率宿卫讨司马昭，于南阙下遇弑","src":[["三国志",["卷4"]],["晋书",["卷2"]],["资治通鉴",["卷77"]]]},{"y":265,"t":"晋王司马昭卒，子司马炎嗣位后迫魏元帝禅让称帝，建立西晋，曹魏亡","src":[["三国志",["卷4"]],["晋书",["卷2","卷3"]],["资治通鉴",["卷79"]]]},{"y":280,"t":"晋水陆大军直捣建业石头城，吴主孙皓面缚出降，西晋灭吴，三国归晋","src":[["晋书",["卷3","卷42"]],["三国志",["卷48"]],["资治通鉴",["卷81"]]]}],"xijin":[{"y":280,"t":"西晋灭吴，三国归晋；颁占田制与罢州郡兵，开启“太康之治”","src":[["资治通鉴",["卷81"]],["晋书",["卷26","卷43"]]]},{"y":291,"t":"晋武帝崩后惠帝即位，次年贾南风诛杨骏与辅政宗王，八王之乱爆发","src":[["资治通鉴",["卷82"]]]},{"y":299,"t":"关陇氐羌齐万年之乱历两年余始平；江统著《徙戎论》警诫五胡内迁隐患","src":[["资治通鉴",["卷82","卷83"]],["晋书",["卷56"]]]},{"y":303,"t":"司马伦篡位败亡后诸王混战；司马颖据邺、司马颙据长安联兵攻洛阳","src":[["资治通鉴",["卷84","卷85"]]]},{"y":304,"t":"司马颖遣并州匈奴五部刘渊归离石发兵，刘渊称汉王、李雄称成都王","src":[["资治通鉴",["卷85"]],["晋书",["卷101","卷121"]]]},{"y":307,"t":"司马睿用王导谋镇建邺，江东初定，王与马共天下之基立","src":[["资治通鉴",["卷86"]],["晋书",["卷98"]]]},{"y":311,"t":"永嘉之乱：汉赵刘曜攻陷洛阳，俘晋怀帝","src":[["资治通鉴",["卷87"]],["晋书",["卷5"]]]},{"y":316,"t":"刘曜围长安迫降晋愍帝，西晋亡；张氏据凉州、拓跋据代北、慕容据昌黎","src":[["资治通鉴",["卷89","卷91"]],["晋书",["卷108"]]]}],"dongjin":[{"y":317,"t":"司马睿在建康即晋王位建东晋；河西前凉、代北代国、辽东前燕并立","src":[["资治通鉴",["卷90"]]]},{"y":322,"t":"王敦之乱：王敦自武昌举兵攻入建康，控制东晋朝政","src":[["资治通鉴",["卷92"]]]},{"y":329,"t":"石勒于洛阳生擒前赵主刘曜，次年克长安灭前赵，后赵统一北方大部","src":[["资治通鉴",["卷94"]]]},{"y":352,"t":"前燕慕容儁大败冉闵灭冉魏，取邺城，正式称帝","src":[["资治通鉴",["卷99","卷100"]]]},{"y":373,"t":"前秦取东晋梁、益二州，周仲孙退走南中，巴蜀入秦","src":[["资治通鉴",["卷103"]]]},{"y":376,"t":"前秦灭前凉、代国，苻坚统一北方","src":[["资治通鉴",["卷104"]]]},{"y":398,"t":"拓跋珪自盛乐迁都平城，正式称帝（北魏道武帝）","src":[["资治通鉴",["卷110"]]]},{"y":420,"t":"晋恭帝禅位于刘裕，东晋亡，宋齐梁陈南朝开启","src":[["资治通鉴",["卷119"]]]}],"nanbei":[{"y":420,"t":"刘裕代晋建宋，南朝开始"},{"y":439,"t":"北魏太武帝灭北凉，统一北方，结束十六国"},{"y":479,"t":"权臣萧道成继废杀宋后废帝后，迫宋顺帝禅位建南齐，南朝宋亡"},{"y":485,"t":"北魏冯太后与孝文帝颁行均田制与三长制，奠定田制根基"},{"y":494,"t":"北魏孝文帝迁都洛阳，推行汉化改革"},{"y":532,"t":"韩陵之战：高欢以少胜多大破尔朱氏二十万联军，入洛阳执掌北魏朝政"},{"y":552,"t":"突厥土门可汗大破柔然，建突厥汗国，称雄漠北"},{"y":580,"t":"杨坚以丞相辅政，韦孝宽平尉迟迥，焚毁邺城"}],"sui":[{"y":581,"t":"杨坚建隋，定都大兴；确立三省六部制，颁《开皇律》","src":[["资治通鉴",["卷175"]],["隋书",["卷25","卷28"]]]},{"y":589,"t":"晋王杨广统军渡江，韩擒虎、贺若弼攻克建康擒陈后主，隋灭陈统一全国","src":[["资治通鉴",["卷177"]]]},{"y":599,"t":"东突厥启民可汗内附，隋于河套北筑大利城","src":[["资治通鉴",["卷178"]]]},{"y":605,"t":"隋炀帝营建东都洛阳、开通济渠；始设进士科创立科举制","src":[["资治通鉴",["卷180"]],["通典",["卷14"]],["唐摭言",["卷一"]],["旧唐书",["卷119"]]]},{"y":609,"t":"隋炀帝西巡张掖，破吐谷浑，置西海、河源、鄯善、且末四郡","src":[["资治通鉴",["卷181"]]]},{"y":612,"t":"隋炀帝征调百万大军东征高句丽，萨水失利","src":[["资治通鉴",["卷181"]]]},{"y":615,"t":"隋炀帝雁门被突厥围困；未几瓦岗军克洛口仓群雄并起","src":[["资治通鉴",["卷182","卷183"]]]},{"y":618,"t":"宇文化及江都兵变弑隋炀帝，隋亡","src":[["资治通鉴",["卷185"]]]}],"tang":[{"y":618,"t":"隋炀帝江都遇弑后，唐王李渊迫隋恭帝杨侑禅让，于长安称帝建立唐朝","src":[["资治通鉴",["卷185"]],["旧唐书",["卷1"]]]},{"y":626,"t":"玄武门之变：秦王李世民伏兵诛太子建成、齐王元吉，唐高祖退位禅让","src":[["资治通鉴",["卷191"]]]},{"y":668,"t":"李勣攻克平壤灭高句丽，置安东都护府","src":[["资治通鉴",["卷201"]],["旧唐书",["卷5"]]]},{"y":713,"t":"先天政变：唐玄宗诛太平公主党开启开元盛世；封渤海郡王","src":[["资治通鉴",["卷210"]],["旧唐书",["卷8","卷199下"]]]},{"y":733,"t":"唐玄宗分全国为开元十五道，置采访使定型道州监察制","src":[["资治通鉴",["卷213"]],["旧唐书",["卷38"]]]},{"y":738,"t":"唐册封皮逻阁为云南王，六诏合一建南诏迁都太和城","src":[["资治通鉴",["卷214"]]]},{"y":805,"t":"永贞内禅：王叔文、柳宗元革新受挫，俱文珍迫顺宗禅位"},{"y":907,"t":"朱温逼唐哀帝禅位建后梁，唐朝灭亡"}],"wudai":[{"y":907,"t":"朱温代唐建后梁；王建在成都称帝建前蜀，契丹耶律阿保机称汗"},{"y":916,"t":"耶律阿保机建契丹国，称帝建元神册"},{"y":925,"t":"后唐庄宗遣军灭前蜀并有巴蜀；次年契丹灭渤海国"},{"y":934,"t":"后唐西川节度使孟知祥兼并东川据有全蜀，趁唐乱于成都称帝建后蜀"},{"y":942,"t":"后晋高祖石敬瑭卒，出帝石重贵即位，用景延广议对契丹“称孙不称臣”"},{"y":954,"t":"高平之战：周世宗柴荣亲征，赵匡胤死战大破北汉与辽联军"},{"y":959,"t":"周世宗北伐辽国，收复瀛、莫、易三州与三关"},{"y":960,"t":"周世宗崩后幼主柴宗训嗣位，殿前都点检赵匡胤陈桥兵变，受禅建宋"}],"beisong":[{"y":960,"t":"殿前都点检赵匡胤发动陈桥兵变，回师开封受后周恭帝禅位，建立北宋"},{"y":961,"t":"宋太祖“杯酒释兵权”定重文轻武，继设通判、转运使收地方权"},{"y":978,"t":"吴越王钱俶纳土归宋，江南和平统一"},{"y":997,"t":"宋太宗分全国为至道十五路，定型“路—州—县”体制"},{"y":1004,"t":"辽萧太后与圣宗统军南下抵澶州，寇准力劝宋真宗亲征，订立澶渊之盟"},{"y":1043,"t":"范仲淹、富弼主持推行“庆历新政”"},{"y":1085,"t":"高太后垂帘起用司马光尽废新法（元祐更化），党争激化"},{"y":1127,"t":"靖康之变：金军二围东京攻陷汴梁，掳宋徽宗、钦宗二帝北去，北宋亡"}],"nansong":[{"y":1127,"t":"赵构即位于南京应天府，南宋开始"},{"y":1141,"t":"秦桧构陷冤杀岳武穆，宋金订立《绍兴和议》，划淮河—大散关为界"},{"y":1153,"t":"金海陵王完颜亮自上京迁都燕京，改名中都大兴府"},{"y":1206,"t":"铁木真相继攻灭克烈、乃蛮等部统一漠北草原，于斡难河源称成吉思汗"},{"y":1215,"t":"金宣宗上年迁都汴京，蒙古遂陷中都，河北、辽东相继失守"},{"y":1263,"t":"南宋权相贾似道于两浙强行推开“公田法”抑买民田，东南离心"},{"y":1276,"t":"伯颜率元军入临安，恭帝出降；元云南行省定治中庆路"},{"y":1279,"t":"陆秀夫等奉宋室退保闽广，崖山海战张世杰覆师，陆秀夫负帝投海宋亡"}],"yuan":[{"y":1279,"t":"张弘范于崖山海战灭南宋，元朝统一全国"},{"y":1281,"t":"元廷置澎湖巡检司管辖澎湖与琉球，并第二次东征日本"},{"y":1287,"t":"忽必烈亲征平定辽东乃颜之乱，设辽阳行省"},{"y":1295,"t":"元成宗即位诏尊孔子、停征日本与安南，整饬吏治开启大德守成"},{"y":1307,"t":"元武宗置和林行省（后改岭北行省），中书省与诸行省行政格局定型"},{"y":1344,"t":"黄河于曹县白茅堤大决口泛滥，元廷命贾鲁治河征发民夫"},{"y":1358,"t":"红巾军三路北伐，中路关先生攻破上都，焚毁宫阙"},{"y":1368,"t":"明大将军徐达、常遇春攻克大都，元顺帝北走上都，元亡"}],"ming":[{"y":1368,"t":"朱元璋于应天称帝建明；徐达北伐克大都，元廷北迁"},{"y":1399,"t":"燕王朱棣于北平起兵发动“靖难之役”"},{"y":1402,"t":"靖难军破南京朱棣即位为明成祖，选解缙等入值文渊阁创内阁制"},{"y":1405,"t":"郑和率宝船队自刘家港首次下西洋"},{"y":1421,"t":"明成祖迁都北京，以南京为留都；1420年设东厂，与锦衣卫称厂卫"},{"y":1513,"t":"吐鲁番满速儿攻占哈密卫，关西诸卫渐次内迁"},{"y":1600,"t":"李化龙平定播州杨应龙之乱，“改土归流”分置遵义、平越二府"},{"y":1644,"t":"李自成破北京，明亡；清军入关"}],"qing":[{"y":1644,"t":"山海关总兵吴三桂降清开关，多尔衮率清军大败李自成大顺军，定都北京"},{"y":1661,"t":"郑成功横渡鹿耳门驱逐荷兰殖民者，收复台湾设承天府"},{"y":1685,"t":"康熙命彭春、萨布素围攻雅克萨，俄军出降撤离"},{"y":1724,"t":"年羹尧平青海罗卜藏丹津"},{"y":1792,"t":"福康安击退廓尔喀，颁《钦定藏内善后章程》与金瓶掣签制"},{"y":1799,"t":"乾隆崩后嘉庆帝亲政，迅雷赐死贪墨权臣和珅，清廷由盛转衰"},{"y":1865,"t":"曾国藩、李鸿章创办江南制造总局，洋务运动兴起"},{"y":1911,"t":"武昌起义爆发，各省响应开启辛亥革命"}],"roc":[{"y":1912,"t":"孙中山于南京就职建中华民国；清帝溥仪退位，二千年帝制终结"},{"y":1919,"t":"巴黎和会外交失利，北京爆发五四运动"},{"y":1921,"t":"中国共产党第一次全国代表大会召开"},{"y":1926,"t":"国民革命军自广州誓师北伐，攻克武昌、南昌"},{"y":1928,"t":"国民革命军北伐完成，张学良东北易帜，南京国民政府形式统一"},{"y":1935,"t":"红军长征途中召开遵义会议，次年会师陕甘"},{"y":1940,"t":"彭德怀指挥八路军发动“百团大战”，破袭正太铁路与华北交通线"},{"y":1948,"t":"辽沈、淮海、平津三大战役展开"},{"y":1927,"t":"四一二、七一五反革命政变接连发生，国民大革命失败；八一南昌起义打响武装反抗国民党反动派第一枪，八七会议确立土地革命与武装反抗总方针，秋收起义后创建井冈山革命根据地，农村包围城市道路开始实践","src":[["1927 1947 1956 1992 关键年份专题",["1927年"]]]},{"y":1947,"t":"刘邓大军千里跃进大别山，揭开战略进攻序幕；《中国土地法大纲》颁布实行耕者有其田；五二〇运动开辟第二条战线；世界方面杜鲁门主义、马歇尔计划出台，冷战正式开始，印巴分治独立","src":[["1927 1947 1956 1992 关键年份专题",["1947年"]]]}],"prc":[{"y":1956,"t":"三大改造基本完成，社会主义基本制度建立，进入社会主义初级阶段；中共八大召开，探索社会主义建设道路的良好开端；提出双百方针；苏共二十大批判斯大林，埃及收回苏伊士运河主权","src":[["1927 1947 1956 1992 关键年份专题",["1956年"]]]},{"y":1992,"t":"邓小平南方谈话解放思想；中共十四大明确经济体制改革目标是建立社会主义市场经济体制；海峡两岸达成九二共识；两极格局结束后世界向多极化发展，北美自由贸易协定签署","src":[["1927 1947 1956 1992 关键年份专题",["1992年"]]]}]},"world":{"land":[[[107.0,77.0],[114.1,75.8],[109.4,74.2],[123.2,73.0],[123.3,73.7],[127.0,73.6],[128.6,73.0],[129.1,72.4],[128.5,72.0],[131.3,70.8],[132.3,71.8],[139.9,71.5],[139.1,72.4],[140.5,72.8],[149.5,72.2],[153.0,70.8],[159.0,70.9],[159.7,69.7],[160.9,69.4],[167.8,69.6],[169.6,68.7],[170.8,69.0],[170.0,69.7],[170.5,70.1],[178.6,69.4],[180,69.0],[180,65.0],[177.4,64.6],[179.5,62.6],[173.7,61.7],[170.3,59.9],[168.9,60.6],[163.5,59.9],[162.0,58.2],[163.2,57.6],[163.1,56.2],[161.7,55.3],[162.1,54.9],[160.4,54.3],[160.0,53.2],[158.5,53.0],[156.8,51.0],[155.4,55.4],[155.9,56.8],[163.7,61.1],[164.5,62.6],[160.1,60.5],[159.3,61.8],[156.7,61.4],[154.2,59.8],[155.0,59.1],[151.3,58.8],[151.3,59.5],[149.8,59.7],[142.2,59.0],[135.1,54.7],[138.2,53.8],[139.9,54.2],[141.4,52.2],[140.1,48.4],[138.2,46.3],[134.9,43.4],[133.5,42.8],[132.3,43.3],[127.5,39.8],[129.5,36.8],[129.1,35.1],[126.5,34.4],[126.1,36.7],[126.9,36.9],[124.7,38.1],[125.3,39.6],[124.3,39.9],[121.1,38.9],[122.2,40.4],[121.6,40.9],[118.0,39.2],[117.5,38.7],[118.9,37.4],[122.4,37.5],[122.5,36.9],[119.2,34.9],[121.9,31.7],[121.3,30.7],[122.1,29.8],[121.7,28.2],[118.7,24.5],[115.9,22.8],[110.8,21.4],[110.4,20.3],[109.9,20.3],[109.9,21.4],[108.5,21.7],[105.9,19.8],[105.7,19.1],[108.9,15.3],[109.3,13.4],[109.2,11.7],[105.2,8.6],[105.1,9.9],[103.5,10.6],[102.6,12.2],[100.8,12.6],[101.0,13.4],[100.1,13.4],[99.2,9.2],[103.0,5.5],[104.2,1.3],[101.4,2.8],[100.1,6.5],[98.5,8.4],[98.3,7.8],[98.8,11.4],[97.2,16.9],[95.4,15.7],[94.2,16.0],[94.3,18.2],[91.4,22.8],[90.5,22.8],[90.3,21.8],[87.0,21.5],[86.5,20.2],[82.2,16.6],[80.3,15.9],[79.9,10.4],[77.5,8.0],[73.5,16.0],[72.6,21.4],[70.5,20.9],[66.4,25.4],[61.5,25.1],[57.4,25.7],[56.5,27.1],[54.7,26.5],[51.5,27.9],[50.1,30.1],[48.0,30.0],[50.8,24.8],[51.0,26.0],[51.6,25.8],[51.8,24.0],[54.0,24.1],[56.4,26.4],[56.8,24.2],[59.8,22.3],[57.8,20.2],[57.7,18.9],[55.3,17.2],[52.4,16.4],[52.2,15.6],[48.7,14.0],[43.5,12.6],[42.6,16.8],[39.1,21.3],[38.5,23.7],[34.6,28.1],[34.9,29.5],[33.9,27.6],[32.4,29.9],[35.5,23.1],[36.9,22.0],[37.5,18.6],[39.3,15.9],[43.3,12.4],[42.7,11.7],[44.6,10.4],[51.1,12.0],[51.0,10.6],[47.7,4.2],[40.3,-2.6],[39.2,-4.7],[38.8,-6.5],[40.5,-10.8],[40.8,-14.7],[39.5,-16.7],[34.8,-19.8],[35.5,-24.1],[32.6,-25.7],[32.2,-28.8],[28.2,-32.8],[25.8,-33.9],[22.6,-33.9],[19.6,-34.8],[18.2,-33.9],[18.2,-31.7],[15.2,-27.1],[14.3,-22.1],[11.8,-18.1],[11.8,-15.8],[13.7,-10.7],[11.9,-5.0],[8.8,-1.1],[9.4,3.7],[8.5,4.8],[5.9,4.3],[4.3,6.3],[-2.0,4.7],[-9.0,4.8],[-12.4,7.3],[-14.8,10.9],[-16.6,12.2],[-17.6,14.7],[-16.5,16.1],[-16.1,18.1],[-17.0,21.9],[-14.4,26.3],[-9.6,29.9],[-9.3,32.6],[-6.9,34.1],[-5.9,35.8],[-2.2,35.2],[1.5,36.6],[9.5,37.4],[11.1,36.9],[10.3,33.8],[19.1,30.3],[20.1,31.0],[20.1,32.2],[21.5,32.8],[28.9,30.9],[31.0,31.6],[33.8,31.0],[36.0,34.6],[36.2,36.7],[32.5,36.1],[27.6,36.7],[26.2,39.5],[29.2,41.2],[33.5,42.0],[38.3,40.9],[40.4,41.0],[41.7,42.0],[36.7,45.2],[39.1,47.3],[35.0,46.3],[36.3,45.1],[33.9,44.4],[32.5,45.3],[33.3,46.1],[30.7,46.6],[27.7,42.6],[28.8,41.1],[26.4,40.2],[24.9,40.9],[23.7,40.7],[24.4,40.1],[23.9,40.0],[22.6,40.3],[24.0,37.7],[23.1,37.9],[23.2,36.4],[22.5,36.4],[19.4,40.3],[19.5,41.7],[13.1,45.7],[12.3,45.4],[12.6,44.1],[18.5,40.2],[16.9,40.4],[17.1,38.9],[16.1,38.0],[15.4,40.0],[8.9,44.4],[6.5,43.1],[3.1,43.1],[3.0,41.9],[0.8,41.0],[-0.3,39.3],[0.1,38.7],[-2.1,36.7],[-5.4,35.9],[-6.5,36.9],[-8.9,36.9],[-9.4,43.0],[-8.0,43.7],[-1.9,43.4],[-1.4,44.0],[-1.2,46.0],[-4.5,48.0],[-4.6,48.7],[-1.6,48.6],[-1.9,49.8],[-1.0,49.3],[1.3,50.1],[1.6,50.9],[3.8,51.6],[4.7,53.1],[8.1,53.5],[8.8,54.0],[8.1,55.5],[8.5,57.1],[10.6,57.7],[10.3,56.9],[10.9,56.5],[9.7,55.5],[10.9,54.0],[12.5,54.5],[14.1,53.8],[17.6,54.9],[19.7,54.4],[21.3,55.2],[21.6,57.4],[24.1,57.0],[24.4,58.4],[23.3,59.2],[29.1,60.0],[28.1,60.5],[22.9,59.8],[21.3,60.7],[21.5,63.2],[25.4,65.1],[23.9,66.0],[22.2,65.7],[21.4,64.4],[17.8,62.7],[17.1,61.3],[18.8,60.1],[16.8,58.7],[15.9,56.1],[12.9,55.4],[10.4,59.5],[8.4,58.3],[5.7,58.6],[5.0,62.0],[10.5,64.5],[14.8,67.8],[19.2,69.8],[24.5,71.0],[28.2,71.2],[31.3,70.5],[30.0,70.2],[31.1,69.6],[32.1,69.9],[40.3,67.9],[41.1,66.8],[40.0,66.3],[33.2,66.6],[34.8,65.9],[34.9,64.4],[37.0,63.8],[36.5,64.8],[37.2,65.1],[39.6,64.5],[40.4,64.8],[39.8,65.5],[42.1,66.5],[43.9,66.1],[44.5,66.8],[43.5,68.6],[46.3,68.3],[46.8,67.7],[45.6,67.0],[46.3,66.7],[53.7,68.9],[54.5,68.8],[53.5,68.2],[58.8,68.9],[59.9,68.3],[61.1,68.9],[60.0,69.5],[60.6,69.9],[68.5,68.1],[69.2,68.6],[66.9,69.5],[66.7,71.0],[69.2,72.8],[72.6,72.8],[71.8,71.4],[72.8,70.4],[72.6,69.0],[73.7,68.4],[71.3,66.3],[72.4,66.2],[75.1,67.8],[74.5,68.3],[74.9,69.0],[73.6,69.6],[74.4,70.6],[73.1,71.4],[74.9,72.1],[74.7,72.8],[75.7,72.3],[75.3,71.3],[76.4,71.2],[75.9,71.9],[77.6,72.3],[81.5,71.8],[80.5,73.6],[86.8,73.9],[86.0,74.5],[87.2,75.1],[100.8,76.4],[104.4,77.7],[106.1,77.4],[104.7,77.1],[107.0,77.0]],[[-90.5,69.5],[-90.6,68.5],[-89.2,69.3],[-87.4,67.2],[-85.6,68.8],[-85.5,69.9],[-82.6,69.7],[-81.3,69.2],[-82.0,68.1],[-81.3,67.6],[-83.3,66.4],[-85.8,66.6],[-87.3,64.8],[-93.2,62.0],[-94.7,58.9],[-93.2,58.8],[-92.3,57.1],[-82.3,55.1],[-82.1,53.3],[-79.9,51.2],[-78.6,52.6],[-79.8,54.7],[-76.5,56.5],[-78.5,58.8],[-77.3,59.9],[-78.1,62.3],[-73.8,62.4],[-69.6,61.1],[-69.3,59.0],[-67.6,58.2],[-64.6,60.3],[-61.4,57.0],[-61.8,56.3],[-57.3,54.6],[-55.8,53.3],[-55.7,52.1],[-60.0,50.2],[-66.4,50.2],[-71.1,46.8],[-65.1,49.2],[-64.2,48.7],[-65.1,48.1],[-64.5,46.2],[-61.5,45.9],[-60.5,47.0],[-59.8,45.9],[-65.4,43.5],[-66.1,43.6],[-66.2,44.5],[-64.4,45.3],[-67.1,45.1],[-70.7,43.0],[-70.0,41.6],[-73.7,40.9],[-71.9,40.9],[-74.0,40.8],[-74.9,38.9],[-75.5,39.5],[-75.1,38.4],[-75.9,37.2],[-76.3,39.2],[-76.3,38.1],[-77.0,38.2],[-75.7,35.6],[-81.3,31.4],[-80.1,26.9],[-80.4,25.2],[-81.7,25.9],[-82.9,29.1],[-84.1,30.1],[-89.2,30.3],[-89.2,29.3],[-90.2,29.1],[-93.8,29.7],[-96.6,28.3],[-97.4,27.4],[-97.9,22.4],[-96.3,19.3],[-94.4,18.1],[-92.0,18.7],[-90.8,19.3],[-90.3,21.0],[-87.1,21.5],[-88.9,15.9],[-85.0,16.0],[-83.4,15.3],[-83.8,11.1],[-81.4,8.8],[-79.6,9.6],[-76.8,8.6],[-74.9,11.1],[-71.8,12.4],[-71.1,12.1],[-71.9,11.4],[-71.7,9.1],[-71.0,9.9],[-71.4,11.0],[-69.9,12.2],[-68.2,10.6],[-64.9,10.1],[-61.9,10.7],[-62.7,10.4],[-62.4,9.9],[-57.1,6.0],[-54.0,5.8],[-51.3,4.2],[-50.0,1.7],[-50.4,-0.1],[-48.6,-0.2],[-48.6,-1.2],[-47.8,-0.6],[-44.9,-1.6],[-44.6,-2.7],[-40.0,-2.9],[-35.6,-5.1],[-34.7,-7.3],[-35.1,-9.0],[-38.7,-13.1],[-39.3,-17.9],[-40.9,-21.9],[-42.0,-23.0],[-47.6,-24.9],[-48.9,-28.7],[-53.8,-34.4],[-56.2,-34.9],[-58.4,-33.9],[-56.8,-36.9],[-59.2,-38.7],[-62.3,-38.8],[-62.1,-40.7],[-62.7,-41.0],[-65.1,-41.1],[-65.0,-42.1],[-63.5,-42.6],[-65.2,-43.5],[-65.6,-45.0],[-67.3,-45.6],[-67.6,-46.3],[-65.6,-47.2],[-66.0,-48.1],[-69.1,-50.7],[-68.2,-52.3],[-70.8,-52.9],[-71.4,-53.9],[-74.9,-52.3],[-75.6,-48.7],[-74.1,-46.9],[-75.6,-46.6],[-74.4,-44.1],[-73.2,-44.5],[-72.7,-42.4],[-73.4,-42.1],[-73.7,-43.4],[-74.3,-43.2],[-73.2,-39.3],[-73.6,-37.2],[-71.4,-32.4],[-70.2,-19.8],[-71.5,-17.4],[-76.0,-14.6],[-79.8,-7.2],[-81.2,-6.1],[-81.4,-4.7],[-79.8,-2.7],[-81.0,-2.2],[-80.9,-1.1],[-77.1,3.8],[-78.2,8.3],[-79.6,8.9],[-80.9,7.2],[-85.7,9.9],[-85.7,11.1],[-87.5,13.3],[-91.2,13.9],[-94.7,16.2],[-96.6,15.7],[-103.5,18.3],[-105.5,19.9],[-106.0,22.8],[-109.3,25.6],[-109.3,26.4],[-112.2,29.0],[-113.9,31.6],[-114.8,31.8],[-114.7,30.2],[-109.4,23.4],[-110.0,22.8],[-112.2,24.7],[-112.3,26.0],[-115.1,27.7],[-114.2,28.6],[-115.5,29.6],[-117.3,33.0],[-120.6,34.6],[-124.4,40.3],[-123.9,45.5],[-124.7,48.2],[-123.1,48.0],[-122.6,47.1],[-122.8,49.0],[-127.4,50.8],[-127.9,52.3],[-129.1,52.8],[-134.1,58.1],[-147.1,60.9],[-148.2,60.7],[-148.0,60.0],[-151.7,59.2],[-150.6,61.3],[-154.0,59.4],[-153.3,58.9],[-154.2,58.1],[-158.4,56.0],[-164.8,54.4],[-157.7,57.6],[-157.0,58.9],[-162.0,58.7],[-161.9,59.6],[-163.8,59.8],[-166.1,61.5],[-164.6,63.1],[-160.8,63.8],[-161.5,64.4],[-160.8,64.8],[-165.0,64.4],[-168.1,65.7],[-164.5,66.6],[-161.7,66.1],[-166.8,68.4],[-161.9,70.3],[-156.6,71.4],[-136.5,68.9],[-129.1,69.8],[-128.1,70.5],[-125.8,69.5],[-124.4,70.2],[-124.3,69.4],[-121.5,69.8],[-115.2,68.9],[-113.9,68.4],[-115.3,67.9],[-109.9,68.0],[-108.9,67.4],[-107.8,67.9],[-108.8,68.3],[-108.2,68.7],[-106.2,68.8],[-101.5,67.6],[-98.4,67.8],[-98.6,68.4],[-97.7,68.6],[-96.1,68.2],[-96.1,67.3],[-94.2,69.1],[-96.5,70.1],[-96.4,71.2],[-95.2,71.9],[-92.9,71.3],[-91.5,70.2],[-92.4,69.7],[-90.5,69.5]],[[-27.1,83.5],[-20.8,82.7],[-31.4,82.0],[-22.9,82.1],[-22.1,81.7],[-23.2,81.2],[-15.8,81.9],[-12.2,81.3],[-20.0,80.2],[-17.7,80.1],[-19.7,78.8],[-19.7,77.6],[-18.5,77.0],[-21.7,76.6],[-19.8,76.1],[-19.6,75.2],[-20.7,75.2],[-19.4,74.3],[-23.6,73.3],[-22.3,72.2],[-24.8,72.3],[-22.1,71.5],[-21.8,70.7],[-23.5,70.5],[-25.5,71.4],[-25.2,70.8],[-26.4,70.2],[-22.3,70.1],[-39.8,65.5],[-41.2,63.5],[-42.8,62.7],[-42.4,61.9],[-43.4,60.1],[-44.8,60.0],[-48.3,60.9],[-51.6,63.6],[-54.0,67.2],[-50.9,69.9],[-54.7,69.6],[-54.4,70.8],[-51.4,70.6],[-55.8,71.7],[-54.7,72.6],[-57.3,74.7],[-61.3,76.1],[-68.5,76.1],[-71.4,77.0],[-66.8,77.4],[-73.2,78.4],[-65.7,79.4],[-68.0,80.1],[-62.2,81.3],[-62.7,81.8],[-50.4,82.4],[-44.5,81.7],[-46.8,82.6],[-35.1,83.6],[-27.1,83.5]],[[143.6,-13.8],[145.4,-15.0],[146.4,-19.0],[148.8,-20.4],[149.7,-22.3],[150.7,-22.4],[152.9,-25.3],[153.6,-28.1],[152.9,-31.6],[150.0,-37.4],[146.3,-39.0],[145.0,-37.9],[143.6,-38.8],[140.6,-38.0],[139.6,-36.1],[138.1,-35.6],[138.2,-34.4],[136.8,-35.3],[137.8,-32.9],[136.0,-34.9],[134.3,-32.6],[131.3,-31.5],[126.1,-32.2],[123.7,-33.9],[119.9,-34.0],[116.6,-35.0],[115.0,-34.2],[115.8,-32.2],[113.3,-26.1],[113.8,-26.5],[113.4,-25.6],[114.2,-26.3],[113.4,-24.4],[114.1,-21.8],[114.2,-22.5],[116.7,-20.7],[120.9,-19.7],[123.0,-16.4],[123.9,-17.1],[123.5,-16.6],[125.7,-14.2],[127.1,-13.8],[129.6,-15.0],[130.6,-12.5],[132.6,-12.1],[131.8,-11.3],[135.3,-12.2],[136.5,-11.9],[137.0,-12.4],[135.5,-15.0],[140.2,-17.7],[141.7,-15.0],[142.1,-11.0],[142.5,-10.7],[143.6,-13.4],[143.6,-13.8]],[[-86.6,73.2],[-85.8,72.5],[-82.3,73.8],[-80.6,72.7],[-80.7,72.1],[-77.8,72.7],[-67.9,70.1],[-67.0,69.2],[-68.8,68.7],[-61.9,66.9],[-63.9,65.0],[-66.7,66.4],[-68.0,66.3],[-68.1,65.7],[-65.3,64.4],[-65.0,62.7],[-68.8,63.7],[-66.2,61.9],[-71.0,62.9],[-74.8,64.7],[-78.6,64.6],[-77.9,65.3],[-74.0,65.5],[-72.9,67.7],[-79.0,70.2],[-81.3,69.7],[-89.5,70.8],[-88.5,71.2],[-89.9,71.2],[-90.2,72.2],[-89.4,73.1],[-85.8,73.8],[-86.6,73.2]],[[-68.5,83.1],[-61.9,82.4],[-67.7,81.5],[-65.5,81.5],[-71.2,79.8],[-76.9,79.3],[-75.5,79.2],[-76.2,79.0],[-75.4,78.5],[-79.8,77.2],[-77.9,76.8],[-86.1,76.3],[-89.6,77.0],[-87.8,77.2],[-88.3,77.9],[-85.0,77.5],[-88.0,78.4],[-85.1,79.3],[-86.9,80.3],[-81.8,80.5],[-87.6,80.5],[-91.6,81.9],[-70.7,83.2],[-68.5,83.1]],[[134.1,-1.2],[134.4,-2.8],[135.5,-3.4],[138.3,-1.7],[144.6,-3.9],[147.6,-6.1],[147.2,-7.4],[148.7,-9.1],[150.8,-10.3],[147.9,-10.1],[144.7,-7.6],[142.6,-9.3],[139.1,-8.1],[137.6,-8.4],[138.7,-7.3],[137.9,-5.4],[133.7,-3.5],[133.0,-4.1],[132.0,-2.8],[133.7,-2.2],[132.2,-2.2],[130.5,-0.9],[134.0,-0.8],[134.1,-1.2]],[[141.0,37.1],[140.3,35.1],[137.2,34.6],[135.8,33.5],[135.1,34.6],[131.0,33.9],[132.0,33.1],[130.7,31.0],[129.4,33.3],[132.6,35.4],[135.7,35.5],[136.7,37.3],[137.4,36.8],[139.4,38.2],[140.3,41.2],[141.4,41.4],[141.9,40.0],[141.0,38.2],[141.0,37.1]],[[105.8,-5.9],[104.7,-5.9],[102.6,-4.2],[95.3,5.5],[97.5,5.2],[100.6,2.1],[102.5,1.4],[103.8,0.1],[103.4,-0.7],[106.1,-3.1],[105.9,-4.3],[105.8,-5.9]],[[117.9,1.8],[119.0,0.9],[117.8,0.8],[116.1,-4.0],[114.9,-4.1],[113.3,-3.1],[110.2,-2.9],[109.1,1.3],[113.0,3.1],[116.7,6.9],[119.2,5.4],[117.3,3.2],[118.0,2.3],[117.9,1.8]],[[57.5,70.7],[51.6,71.5],[52.4,72.8],[54.4,73.6],[53.5,73.7],[55.9,74.6],[55.6,75.1],[68.2,76.9],[68.9,76.5],[68.2,76.2],[58.5,74.3],[55.4,72.4],[55.6,71.5],[57.5,70.7]],[[50.1,-13.6],[50.4,-15.7],[49.7,-15.7],[47.1,-24.9],[45.4,-25.6],[43.8,-24.5],[43.3,-22.1],[44.4,-20.1],[44.4,-16.2],[47.7,-14.6],[49.2,-12.0],[49.8,-12.9],[50.1,-13.6]],[[-114.2,73.1],[-114.7,72.7],[-111.1,72.5],[-109.9,73.0],[-108.2,71.7],[-107.7,72.1],[-108.4,73.1],[-106.5,73.1],[-105.4,72.7],[-104.5,71.0],[-101.0,70.0],[-102.7,69.5],[-102.4,68.8],[-113.3,68.5],[-117.3,70.0],[-112.4,70.4],[-117.9,70.5],[-118.4,70.9],[-116.1,71.3],[-119.4,71.6],[-115.2,73.3],[-114.2,73.1]],[[-3.0,58.6],[-4.1,57.6],[-2.0,57.7],[-3.1,56.0],[-2.1,55.9],[0.5,52.9],[1.7,52.7],[1.4,51.3],[-5.2,50.0],[-3.4,51.4],[-5.3,52.0],[-4.2,52.3],[-4.6,53.5],[-3.1,53.4],[-2.9,54.0],[-4.8,54.8],[-5.0,55.8],[-5.6,55.3],[-6.1,56.8],[-5.0,58.6],[-4.2,58.6],[-3.0,58.6]],[[-94.7,77.1],[-89.2,75.6],[-80.1,75.3],[-81.9,74.4],[-88.2,74.4],[-92.4,74.8],[-92.9,75.9],[-97.1,76.8],[-96.7,77.2],[-94.7,77.1]],[[-175.0,66.6],[-171.9,66.9],[-169.9,66.0],[-172.5,65.4],[-173.0,64.3],[-178.4,65.4],[-178.7,66.1],[-179.9,65.9],[-179.4,65.4],[-180,65.0],[-180,69.0],[-174.9,67.2],[-175.0,66.6]],[[173.0,-40.9],[174.2,-41.3],[172.7,-43.4],[173.1,-43.9],[171.5,-44.2],[169.3,-46.6],[166.7,-46.2],[167.0,-45.1],[170.5,-43.0],[172.8,-40.5],[173.0,-40.9]],[[125.2,1.4],[123.7,0.2],[120.2,0.2],[120.9,-1.4],[123.3,-0.6],[121.5,-1.9],[123.2,-5.3],[122.2,-5.3],[122.7,-4.5],[121.5,-4.6],[121.0,-2.6],[120.3,-2.9],[120.4,-5.5],[119.4,-5.4],[119.5,-3.5],[118.8,-2.8],[120.0,0.6],[120.9,1.3],[124.1,0.9],[125.1,1.6],[125.2,1.4]],[[174.6,-36.2],[176.8,-37.9],[178.5,-37.7],[178.0,-39.2],[177.2,-39.1],[175.2,-41.7],[174.7,-41.3],[174.9,-39.9],[173.8,-39.5],[174.7,-37.4],[172.6,-34.5],[174.3,-35.3],[174.6,-36.2]],[[-120.5,71.4],[-123.1,70.9],[-125.9,71.9],[-123.9,73.7],[-124.9,74.3],[-121.5,74.4],[-115.5,73.5],[-120.5,71.8],[-120.5,71.4]],[[18.3,79.7],[21.5,79.0],[19.0,78.6],[17.1,76.8],[15.9,76.8],[10.4,79.7],[17.0,80.1],[18.3,79.7]],[[-79.7,22.8],[-74.2,20.3],[-75.0,19.9],[-77.8,19.9],[-77.1,20.4],[-78.7,21.6],[-81.8,22.6],[-85.0,21.9],[-83.3,23.0],[-80.6,23.1],[-79.7,22.8]],[[-56.1,50.7],[-56.8,49.8],[-53.5,49.2],[-53.8,48.5],[-53.1,48.7],[-52.6,47.5],[-53.1,46.7],[-54.2,46.8],[-54.2,47.8],[-55.4,46.9],[-56.3,47.6],[-59.3,47.6],[-57.4,50.7],[-55.6,51.3],[-56.1,50.7]],[[-87.0,79.7],[-85.8,79.3],[-90.8,78.2],[-92.9,78.3],[-94.0,78.8],[-93.1,79.4],[-96.7,80.2],[-94.7,81.2],[-92.4,81.3],[-87.8,80.3],[-87.0,79.7]],[[-14.5,66.5],[-14.7,65.8],[-13.6,65.1],[-18.7,63.5],[-22.8,64.0],[-21.8,64.4],[-24.0,64.9],[-22.2,65.4],[-24.3,65.6],[-23.7,66.3],[-20.6,65.7],[-16.2,66.5],[-14.5,66.5]],[[-67.8,-53.9],[-65.0,-54.7],[-69.2,-55.5],[-74.7,-52.8],[-71.1,-54.1],[-69.3,-52.5],[-68.2,-53.1],[-67.8,-53.9]],[[108.6,-6.8],[110.8,-6.5],[115.7,-8.4],[114.6,-8.8],[106.5,-7.4],[105.4,-6.9],[106.1,-5.9],[108.5,-6.4],[108.6,-6.8]],[[-108.2,76.2],[-105.9,76.0],[-106.3,75.0],[-113.7,74.4],[-111.8,75.2],[-117.7,75.2],[-115.4,76.5],[-109.1,75.5],[-110.5,76.4],[-108.5,76.7],[-108.2,76.2]],[[143.6,50.7],[144.7,49.0],[143.2,49.3],[142.6,47.9],[143.5,46.1],[142.7,46.7],[142.1,46.0],[141.7,53.3],[142.7,54.4],[143.2,51.8],[143.6,50.7]],[[121.3,18.5],[122.2,18.5],[122.5,17.1],[121.7,15.9],[121.7,14.3],[124.0,13.8],[124.1,12.5],[122.9,13.6],[120.6,13.9],[121.0,14.5],[120.1,15.0],[119.9,16.4],[120.7,18.5],[121.3,18.5]],[[143.9,44.2],[145.3,44.4],[145.5,43.3],[143.2,42.0],[141.6,42.7],[141.1,41.6],[140.0,41.6],[139.8,42.6],[141.4,43.4],[142.0,45.6],[143.1,44.5],[143.9,44.2]],[[99.9,78.9],[95.0,79.0],[91.2,80.3],[95.9,81.3],[100.2,79.8],[99.9,78.9]],[[126.4,8.4],[126.5,7.2],[126.2,6.3],[125.8,7.3],[125.4,6.8],[125.4,5.6],[124.2,6.2],[123.6,7.8],[121.9,7.2],[123.5,8.7],[125.5,9.0],[125.4,9.8],[126.3,8.8],[126.4,8.4]],[[-85.2,65.7],[-80.1,63.7],[-83.1,64.1],[-85.5,63.1],[-87.2,63.5],[-85.9,65.7],[-85.2,65.7]],[[-100.4,73.8],[-97.4,73.8],[-98.1,73.0],[-96.5,72.6],[-96.7,71.7],[-99.3,71.4],[-102.5,72.5],[-100.4,72.7],[-101.5,73.4],[-100.4,73.8]],[[-6.8,52.3],[-10.0,51.8],[-9.2,52.9],[-9.7,53.9],[-6.7,55.2],[-5.7,54.6],[-6.0,53.2],[-6.8,52.3]],[[-72.6,19.9],[-70.0,19.6],[-68.3,18.6],[-70.7,18.4],[-71.4,17.6],[-74.5,18.3],[-72.3,18.7],[-73.2,19.9],[-72.6,19.9]],[[25.4,80.4],[27.4,80.1],[25.9,79.5],[20.1,79.6],[17.4,80.3],[22.9,80.7],[25.4,80.4]],[[145.1,75.6],[144.3,74.8],[139.0,74.6],[137.0,75.3],[137.5,75.9],[141.5,76.1],[145.1,75.6]],[[-123.5,48.5],[-128.1,50.0],[-128.4,50.8],[-125.8,50.3],[-123.9,49.1],[-123.5,48.5]],[[-93.2,72.8],[-95.4,72.1],[-96.0,73.4],[-94.5,74.1],[-90.5,73.9],[-92.0,73.0],[-93.2,72.8]],[[-116.2,77.6],[-117.1,76.5],[-119.9,76.1],[-122.9,76.1],[-117.6,77.5],[-116.2,77.6]],[[145.4,-40.8],[148.3,-40.9],[147.9,-43.2],[146.0,-43.5],[144.7,-40.7],[145.4,-40.8]],[[-98.5,76.7],[-97.7,76.3],[-98.2,75],[-100.9,75.1],[-100.9,75.6],[-102.5,75.6],[-102.6,76.3],[-98.6,76.6],[-98.5,76.7]],[[152.0,-5.5],[149.7,-6.3],[148.4,-5.4],[150.8,-5.5],[151.5,-4.2],[152.3,-4.9],[152.0,-5.5]],[[105.1,78.3],[99.4,77.9],[102.1,79.3],[105.4,78.7],[105.1,78.3]],[[-100.1,78.3],[-105.2,78.4],[-104.2,78.7],[-105.5,79.3],[-100.8,78.8],[-100.1,78.3]],[[124.4,-10.1],[123.5,-10.2],[124.0,-9.3],[127.3,-8.4],[125.1,-9.4],[124.4,-10.1]],[[81.2,6.2],[80.3,6.0],[79.9,6.8],[80.1,9.8],[81.8,7.5],[81.6,6.5],[81.2,6.2]],[[118.5,9.3],[117.2,8.4],[117.7,9.1],[119.5,11.4],[119.0,10.0],[118.5,9.3]],[[167.1,-22.2],[164.8,-21.1],[164.5,-20.1],[166.6,-21.7],[167.1,-22.2]],[[121.2,22.8],[120.7,22.0],[120.1,23.6],[121.5,25.3],[121.8,24.4],[121.2,22.8]],[[51.1,80.5],[47.6,80.0],[44.8,80.6],[51.5,80.7],[51.1,80.5]],[[-95.6,69.1],[-99.8,69.4],[-98.2,70.1],[-96.3,69.5],[-95.6,69.1]],[[153.1,-4.5],[150.7,-2.7],[153.0,-4.0],[153.1,-4.5]],[[15.5,38.2],[15.1,36.6],[12.4,37.6],[14.8,38.1],[15.5,38.2]],[[-76.3,73.1],[-79.8,72.8],[-80.8,73.7],[-78.1,73.7],[-76.3,73.1]],[[110.3,18.7],[108.7,18.5],[108.6,19.4],[110.8,20.1],[110.6,19.3],[110.3,18.7]],[[-58.5,-51.1],[-58.0,-51.9],[-60.7,-52.3],[-61.2,-51.9],[-59.1,-51.5],[-58.5,-51.1]],[[-132.7,54.0],[-131.7,54.1],[-131.6,52.2],[-133.2,54.2],[-132.7,54.0]]],"eras":[{"n":"古代文明与帝国","span":"前3500年—公元5世纪","unit":"纲要下·第一单元（第1—2课）","f":-3500,"t":476,"events":[{"w":"约前3500年","t":"两河流域出现城市与国家，发明楔形文字，进入文明时代"},{"w":"约前3100年","t":"古埃及初步统一，建立起法老专制统治"},{"w":"约前2500年","t":"印度河流域出现哈拉帕、摩亨佐·达罗等城市文明"},{"w":"约前2070年","t":"中国夏朝建立，王位世袭制取代禅让制"},{"w":"约前18世纪","t":"古巴比伦基本统一两河流域，颁布《汉谟拉比法典》"},{"w":"前776年","t":"第一届古代奥林匹亚竞技会举行"},{"w":"约前8世纪","t":"古希腊城邦逐渐形成，海外殖民扩展"},{"w":"约前6世纪","t":"波斯帝国兴起，横跨亚欧非三洲"},{"w":"前509年","t":"罗马共和国建立"},{"w":"前492年","t":"希波战争爆发，希腊城邦联合抵御波斯入侵"},{"w":"前490年","t":"希波战争·马拉松战役"},{"w":"约前450年","t":"罗马颁布《十二铜表法》，成文法由此开始"},{"w":"前431年","t":"伯罗奔尼撒战争爆发，雅典与斯巴达争霸"},{"w":"前336年","t":"亚历山大即位，随后东征，前331年灭波斯帝国"},{"w":"前331年","t":"亚历山大东征灭波斯帝国"},{"w":"约前324年","t":"孔雀王朝建立，阿育王时期基本统一印度并弘扬佛教"},{"w":"前221年","t":"秦统一六国，建立中国历史上第一个统一的多民族封建国家"},{"w":"前2世纪","t":"罗马控制整个地中海，把它变成罗马的\"内海\""},{"w":"前27年","t":"屋大维建立元首制，罗马进入帝国时代"},{"w":"1世纪","t":"基督教产生于巴勒斯坦地区"},{"w":"313年","t":"罗马皇帝颁布米兰敕令，承认基督教合法"},{"w":"395年","t":"罗马帝国分裂为东西两部分"},{"w":"476年","t":"西罗马帝国灭亡，古典时代终结"}]},{"n":"中古世界","span":"约5—15世纪","unit":"纲要下·第二单元（第3—5课）","f":476,"t":1500,"events":[{"w":"481年","t":"克洛维建立法兰克王国"},{"w":"529年","t":"东罗马帝国编纂《查士丁尼民法大全》，罗马法体系集大成"},{"w":"6世纪","t":"拜占庭帝国成为地跨欧亚非的强盛帝国"},{"w":"622年","t":"穆罕默德迁居麦地那，伊斯兰教历元年"},{"w":"646年","t":"日本大化改新开始，效仿唐制建立中央集权"},{"w":"8世纪","t":"阿拉伯帝国形成地跨亚非欧三洲的大帝国"},{"w":"800年","t":"查理加冕“罗马人的皇帝”"},{"w":"843年","t":"《凡尔登条约》三分帝国"},{"w":"9世纪","t":"西欧封君封臣制度与庄园经济普遍确立"},{"w":"988年","t":"基辅罗斯接受东正教，罗斯文明发展起来"},{"w":"1054年","t":"基督教会分裂为天主教和东正教"},{"w":"1066年","t":"诺曼底公爵征服英格兰，加强王权"},{"w":"1096年","t":"十字军东征开始"},{"w":"12世纪","t":"西欧城市复兴，大学兴起，市民阶层壮大"},{"w":"1192年","t":"日本源赖朝建立镰仓幕府，进入幕府统治时期"},{"w":"1206年","t":"铁木真统一草原，建立大蒙古国"},{"w":"13世纪","t":"马里帝国兴起，成为西非重要贸易强国"},{"w":"1258年","t":"蒙古军攻陷巴格达"},{"w":"14世纪","t":"意大利出现资本主义萌芽，文艺复兴思潮萌发"},{"w":"1453年","t":"奥斯曼攻陷君士坦丁堡"}]},{"n":"走向整体的世界","span":"15—17世纪","unit":"纲要下·第三单元（第6—7课）","f":1500,"t":1700,"events":[{"w":"1405年","t":"郑和率宝船队首下西洋"},{"w":"1487年","t":"迪亚士船队到达好望角"},{"w":"1492年","t":"哥伦布船队到达美洲"},{"w":"1494年","t":"教皇子午线划定瓜分界线"},{"w":"1498年","t":"达·伽马船队直航印度"},{"w":"1519年","t":"麦哲伦船队启航环球"},{"w":"1522年","t":"麦哲伦船队残部完成环球航行"},{"w":"1533年","t":"皮萨罗灭亡印加帝国，西班牙控制南美西部"},{"w":"1543年","t":"哥白尼《天体运行论》出版，提出日心说"},{"w":"1565年","t":"西班牙开辟马尼拉大帆船贸易，联结亚洲与美洲"},{"w":"1588年","t":"英国击败西班牙\"无敌舰队\"，海上力量崛起"},{"w":"1600年","t":"英国东印度公司成立"},{"w":"1602年","t":"荷兰东印度公司成立"},{"w":"1640年","t":"英国资产阶级革命爆发"},{"w":"17世纪","t":"荷兰成为\"海上马车夫\"，垄断世界航运贸易"}]},{"n":"近代世界","span":"16—19世纪末","unit":"纲要下·第四至六单元（第8—13课）","f":1500,"t":1900,"events":[{"w":"1517年","t":"马丁·路德发表《九十五条论纲》"},{"w":"1543年","t":"哥白尼《天体运行论》出版"},{"w":"1555年","t":"《奥格斯堡和约》签订，确立\"教随国定\"原则"},{"w":"1640年","t":"英国资产阶级革命爆发"},{"w":"1648年","t":"《威斯特伐利亚和约》签订，确立国家主权与均势原则"},{"w":"1688年","t":"英国光荣革命"},{"w":"1689年","t":"英国《权利法案》颁布"},{"w":"1721年","t":"俄国彼得一世改革完成，跻身欧洲强国"},{"w":"1733年","t":"凯伊发明飞梭，英国棉纺织业技术革新起步"},{"w":"1765年","t":"哈格里夫斯发明珍妮纺纱机，工业革命开始"},{"w":"1776年","t":"北美《独立宣言》发表"},{"w":"1785年","t":"瓦特改良蒸汽机投入使用，人类进入\"蒸汽时代\""},{"w":"1787年","t":"美国制定《1787年宪法》，确立联邦制与三权分立"},{"w":"1789年","t":"巴黎人民攻占巴士底狱"},{"w":"1804年","t":"拿破仑称帝，颁布《法国民法典》"},{"w":"1815年","t":"滑铁卢战役，拿破仑最终战败"},{"w":"1825年","t":"斯蒂芬森蒸汽机车试车成功，铁路时代到来"},{"w":"1836年","t":"英国宪章运动开始，工人阶级争取政治权利"},{"w":"1848年","t":"《共产党宣言》发表"},{"w":"1859年","t":"达尔文《物种起源》出版，进化论冲击神学世界观"},{"w":"1861年","t":"俄国废除农奴制改革"},{"w":"1866年","t":"西门子研制发电机，第二次工业革命展开"},{"w":"1868年","t":"日本明治维新开始"},{"w":"1871年","t":"德意志帝国统一；巴黎公社建立无产阶级政权"},{"w":"1884年","t":"列强召开柏林会议，加紧瓜分非洲"},{"w":"1889年","t":"第二国际成立，推动工人运动发展"}]},{"n":"现代世界","span":"20世纪至今","unit":"纲要下·第七至九单元（第14—23课）","f":1900,"t":2010,"events":[{"w":"1914年","t":"萨拉热窝事件引爆第一次世界大战"},{"w":"1917年","t":"俄国十月革命胜利"},{"w":"1918年","t":"第一次世界大战结束，凡尔赛—华盛顿体系筹建"},{"w":"1919年","t":"巴黎和会签订《凡尔赛条约》"},{"w":"1921年","t":"苏俄实行新经济政策，探索社会主义建设道路"},{"w":"1922年","t":"华盛顿会议签订《九国公约》，调整亚太秩序"},{"w":"1928年","t":"苏联开始第一个五年计划，工业化迅速推进"},{"w":"1929年","t":"资本主义世界经济大危机"},{"w":"1933年","t":"罗斯福就任美国总统，推行新政加强国家干预"},{"w":"1938年","t":"慕尼黑协定签订，绥靖政策达到顶点"},{"w":"1939年","t":"德国闪击波兰，二战全面爆发"},{"w":"1941年6月","t":"德国进攻苏联，苏德战争爆发"},{"w":"1941年12月","t":"日本偷袭珍珠港，太平洋战争爆发"},{"w":"1942年1月","t":"《联合国家宣言》签署，世界反法西斯同盟正式形成"},{"w":"1945年","t":"联合国制宪会议在旧金山举行"},{"w":"1945年2月","t":"雅尔塔会议商讨战后秩序"},{"w":"1945年9月2日","t":"日本签署投降书，第二次世界大战结束"},{"w":"1945年10月","t":"联合国正式成立，中国为安理会常任理事国"},{"w":"1947年","t":"杜鲁门主义出台，冷战开始"},{"w":"1949年","t":"北大西洋公约组织成立"},{"w":"1955年","t":"华沙条约组织成立，两极格局最终形成"},{"w":"1960年","t":"非洲17国独立，\"非洲年\""},{"w":"1961年","t":"不结盟运动正式形成"},{"w":"1967年","t":"欧洲共同体成立"},{"w":"1971年","t":"中华人民共和国恢复在联合国的合法席位"},{"w":"1989年","t":"东欧剧变"},{"w":"1991年","t":"苏联解体，两极格局瓦解"},{"w":"1993年","t":"欧洲联盟正式成立"},{"w":"1995年","t":"世界贸易组织成立"},{"w":"1997年","t":"亚洲金融危机爆发"},{"w":"2001年","t":"中国加入世界贸易组织"},{"w":"2008年","t":"国际金融危机爆发"}]}],"anchors":[{"n":"两河流域","c":[43.3,32.0],"e":0,"d":"苏美尔城邦与古巴比伦，《汉谟拉比法典》","u":"第1课"},{"n":"尼罗河流域","c":[31.2,26.5],"e":0,"d":"古埃及文明，象形文字与金字塔","u":"第1课"},{"n":"印度河流域","c":[69.5,27.3],"e":0,"d":"哈拉帕与摩亨佐·达罗，种姓社会","u":"第1课"},{"n":"殷墟","c":[114.3,36.1],"e":0,"d":"中华文明，甲骨文与青铜器","u":"第1课"},{"n":"克里特岛","c":[25.3,35.2],"e":0,"d":"米诺斯文明，欧洲文明源头之一","u":"第1课"},{"n":"雅典","c":[23.7,38.0],"e":0,"d":"古希腊城邦民主政治","u":"第1课"},{"n":"迦太基","c":[10.3,36.9],"e":0,"d":"地中海西部强国，布匿战争","u":"第2课"},{"n":"波斯波利斯","c":[52.9,29.9],"e":0,"d":"波斯帝国，君主专制与行省制","u":"第2课"},{"n":"马其顿","c":[22.2,40.6],"e":0,"d":"亚历山大东征与希腊化时代","u":"第2课"},{"n":"罗马城","c":[12.5,41.9],"e":0,"d":"罗马共和国→帝国，罗马法源流","u":"第2课"},{"n":"君士坦丁堡","c":[28.98,41.01],"e":1,"d":"拜占庭帝国，《罗马民法大全》","u":"第3课"},{"n":"亚琛","c":[6.09,50.78],"e":1,"d":"法兰克王国，封君封臣制度","u":"第3课"},{"n":"伦敦","c":[-0.13,51.5],"e":1,"d":"英国王权与议会，《大宪章》","u":"第3课"},{"n":"威尼斯","c":[12.34,45.44],"e":1,"d":"城市自治与商业复兴","u":"第3课"},{"n":"莫斯科","c":[37.6,55.75],"e":1,"d":"莫斯科公国崛起","u":"第3课"},{"n":"麦地那","c":[39.61,24.47],"e":1,"d":"7世纪伊斯兰教与阿拉伯国家兴起","u":"第4课"},{"n":"巴格达","c":[44.4,33.3],"e":1,"d":"阿拔斯王朝，东西方交流桥梁","u":"第4课"},{"n":"布尔萨","c":[29.06,40.19],"e":1,"d":"奥斯曼帝国兴起，1453年灭拜占庭","u":"第4课"},{"n":"德里","c":[77.2,28.6],"e":1,"d":"德里苏丹国，伊斯兰教传入印度","u":"第4课"},{"n":"奈良","c":[135.83,34.68],"e":1,"d":"大化改新与律令制，后入幕府时代","u":"第4课"},{"n":"开城","c":[126.72,37.97],"e":1,"d":"高丽王朝，仿唐制建国","u":"第4课"},{"n":"廷巴克图","c":[-3.0,16.77],"e":1,"d":"桑海帝国，西非贸易与学术中心","u":"第5课"},{"n":"阿克苏姆","c":[38.72,14.12],"e":1,"d":"埃塞俄比亚，红海贸易国家","u":"第5课"},{"n":"大津巴布韦","c":[30.93,-20.27],"e":1,"d":"石头城，南部非洲国家","u":"第5课"},{"n":"蒂卡尔","c":[-89.62,17.22],"e":1,"d":"玛雅文明，城市与历法","u":"第5课"},{"n":"特诺奇蒂特兰","c":[-99.13,19.43],"e":1,"d":"阿兹特克都城，浮动园地","u":"第5课"},{"n":"库斯科","c":[-71.97,-13.53],"e":1,"d":"印加帝国都城","u":"第5课"},{"n":"里斯本","c":[-9.14,38.72],"e":2,"d":"葡萄牙，王室支持远洋探索","u":"第6课"},{"n":"塞维利亚","c":[-5.99,37.39],"e":2,"d":"西班牙，资助哥伦布西航","u":"第6课"},{"n":"圣萨尔瓦多","c":[-74.5,24.1],"e":2,"d":"1492年哥伦布首航到达","u":"第6课"},{"n":"好望角","c":[18.47,-34.36],"e":2,"d":"1487年迪亚士到达","u":"第6课"},{"n":"卡里卡特","c":[75.83,11.25],"e":2,"d":"1498年达·伽马直通印度","u":"第6课"},{"n":"马六甲","c":[102.25,2.19],"e":2,"d":"东西方海上商路枢纽","u":"第6课"},{"n":"麦哲伦海峡","c":[-68.6,-53.3],"e":2,"d":"1520年船队穿越南美南端","u":"第6课"},{"n":"马尼拉","c":[120.98,14.6],"e":2,"d":"麦哲伦终点与大帆船贸易","u":"第6课"},{"n":"刘家港","c":[121.17,31.47],"e":2,"d":"1405年郑和首航出发地","u":"第6课"},{"n":"佛罗伦萨","c":[11.25,43.77],"e":3,"d":"文艺复兴发源地","u":"第8课"},{"n":"维滕贝格","c":[12.97,51.87],"e":3,"d":"路德《九十五条论纲》，宗教改革","u":"第8课"},{"n":"伦敦","c":[-0.13,51.5],"e":3,"d":"1689年《权利法案》与君主立宪","u":"第9课"},{"n":"费城","c":[-75.16,39.95],"e":3,"d":"《独立宣言》与1787年宪法","u":"第9课"},{"n":"巴黎","c":[2.35,48.86],"e":3,"d":"启蒙运动中心与1789年大革命","u":"第9课"},{"n":"阿姆斯特丹","c":[4.9,52.37],"e":3,"d":"荷兰东印度公司，\"海上马车夫\"","u":"第12课"},{"n":"曼彻斯特","c":[-2.24,53.48],"e":3,"d":"工业革命棉纺织中心","u":"第10课"},{"n":"布鲁塞尔","c":[4.35,50.85],"e":3,"d":"1848年《共产党宣言》问世","u":"第11课"},{"n":"南京","c":[118.8,32.06],"e":3,"d":"1842年《南京条约》，门户被迫打开","u":"第12课"},{"n":"加尔各答","c":[88.36,22.57],"e":3,"d":"英国东印度公司统治印度","u":"第12课"},{"n":"巴达维亚","c":[106.85,-6.17],"e":3,"d":"荷兰殖民爪哇的统治中心","u":"第12课"},{"n":"开普敦","c":[18.42,-33.93],"e":3,"d":"好望角殖民地，欧亚航路补给站","u":"第12课"},{"n":"苏伊士","c":[32.55,29.97],"e":3,"d":"1869年运河通航，欧亚捷径","u":"第12课"},{"n":"柏林","c":[13.4,52.52],"e":3,"d":"1884年柏林会议，瓜分非洲规则","u":"第12课"},{"n":"东京","c":[139.7,35.7],"e":3,"d":"1868年明治维新，走上资本主义道路","u":""},{"n":"太子港","c":[-72.34,18.54],"e":3,"d":"1804年海地独立，拉美首个共和国","u":"第13课"},{"n":"加拉加斯","c":[-66.9,10.49],"e":3,"d":"玻利瓦尔领导西属拉美独立","u":"第13课"},{"n":"萨拉热窝","c":[18.42,43.86],"e":4,"d":"1914年斐迪南大公遇刺，一战导火索","u":"第14课"},{"n":"凡尔登","c":[5.38,49.16],"e":4,"d":"1916年凡尔登战役，\"绞肉机\"","u":"第14课"},{"n":"凡尔赛","c":[2.12,48.8],"e":4,"d":"1919年巴黎和会与《凡尔赛条约》","u":"第14课"},{"n":"彼得格勒","c":[30.3,59.94],"e":4,"d":"1917年十月革命","u":"第15课"},{"n":"莫斯科","c":[37.6,55.75],"e":4,"d":"苏联工业化与苏联模式","u":"第15课"},{"n":"华盛顿","c":[-77.04,38.9],"e":4,"d":"1921年华盛顿会议，重建亚太秩序","u":"第14课"},{"n":"珍珠港","c":[-157.86,21.36],"e":4,"d":"1941年太平洋战争爆发","u":"第17课"},{"n":"斯大林格勒","c":[44.53,48.71],"e":4,"d":"1942—43年战役，二战转折点","u":"第17课"},{"n":"诺曼底","c":[-0.5,49.4],"e":4,"d":"1944年开辟欧洲第二战场","u":"第17课"},{"n":"雅尔塔","c":[34.17,44.47],"e":4,"d":"1945年雅尔塔会议，战后安排","u":"第17课"},{"n":"旧金山","c":[-122.42,37.77],"e":4,"d":"1945年联合国制宪会议","u":"第17课"},{"n":"纽约","c":[-73.97,40.75],"e":4,"d":"联合国总部所在地","u":"第17课"},{"n":"柏林","c":[13.4,52.52],"e":4,"d":"战败分区占领，1961年柏林墙","u":"第18课"},{"n":"万隆","c":[107.61,-6.91],"e":4,"d":"1955年亚非会议，万隆精神","u":"第21课"},{"n":"新德里","c":[77.2,28.6],"e":4,"d":"1947年印度独立","u":"第21课"},{"n":"温得和克","c":[17.08,-22.57],"e":4,"d":"1990年纳米比亚独立，殖民体系瓦解","u":"第21课"},{"n":"哈瓦那","c":[-82.38,23.13],"e":4,"d":"1959年古巴革命，1962年导弹危机","u":"第18课"},{"n":"东京","c":[139.7,35.7],"e":4,"d":"战后日本经济高速发展","u":"第19课"},{"n":"北京","c":[116.4,39.9],"e":4,"d":"1971年恢复联合国合法席位","u":""},{"n":"斯巴达","c":[22.6,36.9],"e":0,"d":"与雅典并立的军事强国城邦","u":"第1课"},{"n":"尼尼微","c":[43.1,36.4],"e":0,"d":"亚述帝国都城","u":"第2课"},{"n":"推罗","c":[35.2,33.3],"e":0,"d":"腓尼基航海与字母文字","u":"第1课"},{"n":"开罗","c":[31.2,30.0],"e":1,"d":"法蒂玛王朝与萨拉丁时代的大城","u":"第4课"},{"n":"撒马尔罕","c":[66.97,39.65],"e":1,"d":"帖木儿帝国都城，丝路枢纽","u":"第4课"},{"n":"巴黎","c":[2.35,48.86],"e":1,"d":"卡佩王朝王权与市民城市","u":"第3课"},{"n":"加那利","c":[-15.4,28.1],"e":2,"d":"远洋航行的中继补给站","u":"第6课"},{"n":"圣胡安","c":[-66.1,18.4],"e":2,"d":"西班牙在加勒比的早期殖民点","u":"第7课"},{"n":"维也纳","c":[16.37,48.2],"e":3,"d":"维也纳会议后的欧洲协调中心","u":""},{"n":"莫斯科","c":[37.6,55.75],"e":3,"d":"1861年俄国废除农奴制改革","u":"第13课"},{"n":"里约热内卢","c":[-43.2,-22.9],"e":3,"d":"1808年葡萄牙王室迁都于此","u":"第12课"},{"n":"德黑兰","c":[51.4,35.7],"e":4,"d":"1943年德黑兰会议","u":"第17课"},{"n":"贝尔格莱德","c":[20.46,44.8],"e":4,"d":"1961年不结盟运动首次会议","u":"第21课"},{"n":"上海","c":[121.47,31.23],"e":4,"d":"2001年上海合作组织成立","u":""},{"n":"亚历山大城","c":[29.9,31.2],"e":0,"d":"亚历山大建城，希腊化时代学术中心","u":"第2课"},{"n":"基辅","c":[30.5,50.45],"e":1,"d":"988年受洗，东正教传入罗斯","u":"第3课"},{"n":"日内瓦","c":[6.15,46.2],"e":4,"d":"1954年日内瓦会议（新中国首次以五大国身份参加）","u":""},{"n":"迈锡尼","c":[22.79,37.28],"e":0,"d":"希腊本土早期文明中心，迈锡尼文明由此得名，与克里特文明前后相继","u":"纲要下·第2课 古代世界的帝国与文明的交流"},{"n":"大马士革","c":[36.3,33.5],"e":1,"d":"倭马亚王朝都城，阿拉伯帝国政治与商贸中心","u":"纲要下·第4课 中古亚洲"},{"n":"纽芬兰","c":[-52.6,48.5],"e":2,"d":"英法渔民越洋所至的北美大渔场，早期跨大西洋渔业节点","u":"纲要下·第7课 全球航路的开辟"},{"n":"长崎","c":[129.87,32.75],"e":2,"d":"日本锁国时代荷兰贸易据点（出岛），全球贸易网的东方节点","u":"选必二·第7课 全球贸易网从古到今"},{"n":"滑铁卢","c":[4.4,50.68],"e":3,"d":"1815年拿破仑军队最终战败之地，法兰西第一帝国终结","u":"纲要下·第9课 资产阶级革命与资本主义制度的确立"},{"n":"慕尼黑","c":[11.58,48.14],"e":4,"d":"1938年英法与德意签署协定，绥靖政策达到顶点","u":"纲要下·第17课 第二次世界大战"},{"n":"波茨坦","c":[13.06,52.4],"e":4,"d":"1945年7月中美英发表《波茨坦公告》，敦促日本无条件投降","u":"纲要下·第17课 第二次世界大战"},{"n":"开罗","c":[31.2,30.0],"e":4,"d":"1943年中美英《开罗宣言》在此发表，明确日本侵占的中国领土必须归还","u":"纲要下·第17课 第二次世界大战"},{"n":"华沙","c":[21.01,52.23],"e":4,"d":"1955年苏联与东欧七国在此签约，华约成立，两大军事集团对峙完成","u":"纲要下·第18课 冷战与国际格局的演变"},{"n":"广岛","c":[132.46,34.39],"e":4,"d":"1945年8月6日美国在此投下原子弹","u":"纲要下·第17课 第二次世界大战"},{"n":"长崎","c":[129.87,32.75],"e":4,"d":"1945年8月9日美国在此投下第二颗原子弹","u":"纲要下·第17课 第二次世界大战"}],"routes":[{"n":"迪亚士（1488）","e":2,"k":"sail","u":"第6课","pts":[[-9.14,38.72],[-15.4,28.1],[18.47,-34.36]]},{"n":"达·伽马（1498）","e":2,"k":"sail","u":"第6课","pts":[[-9.14,38.72],[-15.4,28.1],[18.47,-34.36],[57,-20],[75.83,11.25]]},{"n":"哥伦布（1492）","e":2,"k":"sail","u":"第6课","pts":[[-5.99,37.39],[-15.4,28.1],[-45,30],[-74.5,24.1]]},{"n":"麦哲伦（1519—22）","e":2,"k":"sail","u":"第6课","pts":[[-5.99,37.39],[-30,25],[-45,0],[-68.6,-53.3],[-110,-40],[-140,-15],[120.98,14.6]]},{"n":"郑和（1405—33）","e":2,"k":"sail","u":"第6课","pts":[[121.17,31.47],[112,16],[102.25,2.19],[94,6],[80.3,5.5],[75.83,11.25]]},{"n":"三角贸易","e":2,"k":"sail","u":"第7课","pts":[[-2.99,53.41],[-13.23,8.48],[-76.79,17.97],[-45,35],[-2.99,53.41]]},{"n":"\"铁幕\"线（丘吉尔）","e":4,"k":"wall","u":"第18课","pts":[[14.55,53.43],[22,50],[26,46],[20,44],[13.77,45.65]]},{"n":"亚历山大东征（前334—前324）","e":0,"k":"land","u":"第2课","pts":[[22.4,40.6],[29.5,31.2],[44.4,33.3],[67,35],[71.5,32.5]]},{"n":"玄奘西行（629—645）","e":1,"k":"land","u":"第4课","pts":[[108.94,34.27],[103.2,38.5],[94.7,40.2],[82.9,41.7],[75.7,42.6],[67,39.6],[72,34.5],[78,27.5],[85.5,25.1]]},{"n":"丝绸之路（陆上）","e":1,"k":"land","u":"第4课","pts":[[108.94,34.27],[94.7,40.2],[75.7,42.6],[67,39.6],[51,35],[44.4,33.3],[28,41],[12.5,41.9]]},{"n":"海上丝绸之路","e":1,"k":"sea","u":"第4课","pts":[[119.5,30],[110,19],[102.25,2.19],[80,6],[57,25],[45,27]]},{"n":"卡博特（1497）","e":2,"k":"sail","pts":[[-2.6,51.45],[-8.2,49.6],[-25,47.2],[-40,47.5],[-52.6,48.5]]},{"n":"一战西线（1914—18）","e":4,"k":"wall","pts":[[2.75,51.13],[3.1,50.7],[4.7,50.0],[5.38,49.16],[5.9,48.8],[7.0,47.6]]}],"topics":[{"id":"w01","t":"古代文明的产生与多元特点","unit":"纲要下·第一单元","f":-3500,"t2":476,"era":0,"pts":["最初的文明出现在西亚两河流域、北非尼罗河流域、南亚印度河与恒河流域、中国黄河长江流域，以及欧洲巴尔干半岛南部和爱琴海地区，呈现多元格局。","农耕与畜牧的产生使人类从食物采集者变为生产者，出现剩余产品、私有制与阶级，国家随之产生，文字成为文明的重要标志。","古代西亚《汉谟拉比法典》是世界上现存最早的较完整成文法典；古埃及建立法老专制统治，金字塔与象形文字闻名；古印度形成种姓制度与佛教。","古希腊城邦中雅典建立民主政治，斯巴达实行寡头政治；罗马从共和国走向帝国，以《十二铜表法》为起点发展出完备的罗马法体系。","波斯帝国、亚历山大帝国、罗马帝国先后建立起地跨欧亚非的大帝国，推动不同文明区域的交流与碰撞。"],"concepts":["农耕文明","城邦","雅典民主政治","成文法","罗马法","种姓制度"],"cn":"中国在这一时期形成夏商周文明与甲骨文、青铜礼乐，与两河、埃及、印度文明并列，同属人类早期文明的多元发生。"},{"id":"w02","t":"中古时期的世界","unit":"纲要下·第二单元","f":476,"t2":1500,"era":1,"pts":["西欧进入封建社会，形成封君封臣制度与庄园经济，基督教会在思想与社会生活中占据支配地位；中后期王权逐步强化，城市复兴，大学兴起。","拜占庭帝国延续罗马法统，编成《查士丁尼民法大全》；俄罗斯在基辅罗斯基础上逐步统一，形成中央集权国家。","阿拉伯帝国兴起后地跨亚欧非三洲，保存并传播古典文化，成为东西方文化交流的桥梁；奥斯曼帝国兴起后控制亚欧商路要冲。","南亚笈多帝国与德里苏丹国先后统治印度；东亚日本经大化改新确立中央集权，后进入幕府统治；朝鲜半岛与中国保持密切往来。","美洲的玛雅、阿兹特克、印加文明与非洲的阿克苏姆、马里、桑海等文明独立发展；丝绸之路与印度洋贸易网把各区域联结起来。"],"concepts":["封君封臣制","庄园经济","《查士丁尼民法大全》","伊斯兰文明","幕府统治","跨洲贸易"],"cn":"中古中国历经隋唐至明清前夜，制度与文明高度发达；阿拉伯商人、遣唐使、朝贡贸易把中国与中古世界紧密相连。"},{"id":"w03","t":"走向整体的世界","unit":"纲要下·第三单元","f":1400,"t2":1700,"era":2,"pts":["新航路开辟的动因包括商品经济发展、对黄金与香料的渴求、传播宗教的愿望，以及航海技术、造船技术、地理知识的进步。","迪亚士到达好望角、达·伽马直航印度、哥伦布到达美洲、麦哲伦船队完成环球航行，\"地圆说\"得到证实，世界主要大洋与大陆被联为一体。","全球联系初步建立：人口跨洲迁移（欧洲人移居美洲、非洲奴隶贸易）、物种与商品大交流（美洲作物外传、马匹与传染病传入美洲），改变了世界人文地理格局。","商业革命与价格革命发生，欧洲商业中心从地中海转移到大西洋沿岸，封建地主阶层衰落、资产阶级实力上升。","葡萄牙、西班牙、荷兰、英国、法国先后展开早期殖民扩张，建立殖民据点与贸易垄断，亚非拉的原有社会发展进程被打断。"],"concepts":["新航路开辟","商业革命","价格革命","物种交换","三角贸易","早期殖民扩张"],"cn":"郑和七下西洋（1405—1433）时间早于欧洲远航，但未转向持续的海上扩张；明清的海禁与广州十三行贸易，与欧洲大航海形成鲜明对照。"},{"id":"w04","t":"资本主义制度的确立","unit":"纲要下·第四单元","f":1300,"t2":1900,"era":3,"pts":["文艺复兴以人文主义为核心，肯定人的价值与现世生活，但丁、达·芬奇、莎士比亚等推动了思想解放，也为近代科学奠基。","宗教改革打破天主教会的精神垄断，路德\"因信称义\"、《九十五条论纲》传布，新教派出现，民族语言与民族国家意识增强。","近代科学革命从哥白尼\"日心说\"到牛顿经典力学体系，确立了实验与数学结合的理性方法，神学世界观受到冲击。","启蒙运动高举理性旗帜，孟德斯鸠三权分立、伏尔泰天赋人权、卢梭社会契约与人民主权，为资产阶级革命提供了理论武器。","英国经1640年革命与1688年光荣革命确立君主立宪制；美国独立战争后制定1787年宪法，确立联邦制与三权分立；法国大革命后颁布《人权宣言》，拿破仑《民法典》传播革命原则。"],"concepts":["人文主义","因信称义","日心说","理性主义","君主立宪制","三权分立","《人权宣言》"],"cn":"明末清初中国出现黄宗羲、顾炎武等早期启蒙思想，但未形成系统的社会变革思潮；同期西方已走向制度变革。"},{"id":"w05","t":"工业革命与马克思主义的诞生","unit":"纲要下·第五单元","f":1760,"t2":1900,"era":3,"pts":["第一次工业革命始于18世纪60年代英国棉纺织业，珍妮纺纱机、瓦特改良蒸汽机相继问世，机器生产取代手工劳动，人类进入\"蒸汽时代\"。","第二次工业革命以电力的广泛应用为标志，西门子发电机、内燃机、化学工业与新兴通讯手段出现，人类进入\"电气时代\"，重工业成为主导。","工业革命使生产力极大提高，工厂制度确立，城市化加速，同时造成贫富分化、工人劳动条件恶劣与环境污染等社会问题。","工人阶级登上历史舞台，英国宪章运动、法国里昂工人起义、德意志西里西亚织工起义相继爆发。","1848年《共产党宣言》发表，标志马克思主义诞生；1871年巴黎公社是无产阶级建立政权的第一次伟大尝试。"],"concepts":["蒸汽时代","电气时代","工厂制度","科学社会主义","《共产党宣言》","巴黎公社"],"cn":"两次工业革命后西方列强加紧扩张，鸦片战争打开中国大门；中国近代的洋务运动、民族工业兴起即是对工业文明冲击的回应。"},{"id":"w06","t":"世界殖民体系与亚非拉民族独立运动","unit":"纲要下·第六单元","f":1500,"t2":1945,"era":3,"pts":["拉美地区在19世纪初掀起独立运动，玻利瓦尔、圣马丁领导西属殖民地独立；巴西独立后建立帝国，拉美多数国家取得政治独立但经济依附西方。","19世纪末20世纪初，列强瓜分非洲（1884年柏林会议）、侵略亚洲，资本主义世界殖民体系最终形成，亚非拉绝大部分地区沦为殖民地或半殖民地。","亚洲觉醒：印度国大党成立、提拉克领导反英斗争，伊朗立宪革命，中国辛亥革命，亚洲民族民主意识高涨。","非洲人民以武装抵抗为主，埃及抗英、埃塞俄比亚抗意（阿杜瓦战役）取得胜利，但多数地区仍被瓜分。","一战与十月革命后，亚非拉民族民主运动高涨：甘地\"非暴力不合作\"、凯末尔革命、尼加拉瓜桑地诺抗美、墨西哥卡德纳斯改革。"],"concepts":["玻利瓦尔","柏林会议","亚洲觉醒","非暴力不合作","凯末尔革命","民族民主运动"],"cn":"中国在鸦片战争后逐步沦为半殖民地，辛亥革命推翻帝制，五四运动与新民主主义革命成为亚洲民族解放运动的重要组成部分。"},{"id":"w07","t":"两次世界大战与国际秩序","unit":"纲要下·第七单元","f":1914,"t2":1945,"era":4,"pts":["第一次世界大战的根源是帝国主义国家政治经济发展不平衡与两大军事集团的对峙，萨拉热窝事件成为导火索，1914—1918年战争造成空前浩劫。","战后巴黎和会签订《凡尔赛条约》、华盛顿会议签订《九国公约》，建立起凡尔赛—华盛顿体系，实际是列强重新瓜分世界的秩序。","俄国十月革命建立世界上第一个社会主义国家，打破资本主义一统天下；苏联的社会主义建设道路深刻影响20世纪世界历史。","1929年经济大危机席卷资本主义世界，美国推行罗斯福新政加强国家干预；德意日走上法西斯道路，成为二战策源地。","1939年德国突袭波兰，二战全面爆发；1942年《联合国家宣言》签署，世界反法西斯同盟形成；1945年日本投降，二战结束，联合国成立。"],"concepts":["凡尔赛—华盛顿体系","十月革命","经济大危机","罗斯福新政","绥靖政策","反法西斯同盟"],"cn":"中国是二战东方主战场，抗日战争是世界反法西斯战争的重要组成部分；中国作为创始会员国加入联合国并成为安理会常任理事国。"},{"id":"w08","t":"冷战与20世纪下半期世界","unit":"纲要下·第八单元","f":1945,"t2":1991,"era":4,"pts":["二战后美苏从盟友走向对抗，1947年杜鲁门主义出台标志冷战开始，马歇尔计划、北约与华约相继建立，两极格局最终形成。","冷战表现为政治对抗、军事对峙、意识形态斗争与局部热战（朝鲜战争、越南战争、古巴导弹危机），但未爆发新的世界大战。","资本主义国家加强国家干预、建设\"福利国家\"，第三次科技革命推动生产力飞跃，经济一度高速增长。","社会主义国家在改革中探索：苏联赫鲁晓夫、勃列日涅夫、戈尔巴乔夫改革，东欧国家改革，中国走出中国特色社会主义道路。","第三世界兴起：万隆会议、不结盟运动、非洲年（1960年17国独立），发展中国家成为国际舞台重要力量。"],"concepts":["杜鲁门主义","马歇尔计划","两极格局","福利国家","不结盟运动","第三世界"],"cn":"新中国成立后\"一边倒\"加入社会主义阵营，1971年恢复联合国合法席位，1972年中美关系正常化，1978年改革开放深刻改变了世界格局的力量对比。"},{"id":"w09","t":"当代世界发展的特点与趋势","unit":"纲要下·第九单元","f":1991,"t2":2010,"era":4,"pts":["1991年苏联解体、东欧剧变，两极格局瓦解，世界朝着多极化方向发展，美国、欧盟、俄罗斯、中国、日本等多方力量并存。","经济全球化深入发展：世界贸易组织成立、跨国公司与国际分工扩展，2001年中国加入世贸组织，深度融入全球经济体系。","区域集团化同步推进：欧洲联盟、北美自由贸易区、亚太经合组织等区域合作组织发展。","人类面临共同挑战：气候变化、环境污染、资源短缺、恐怖主义、公共卫生危机、贫富分化，需要各国合作应对。","和平与发展仍是时代主题，构建人类命运共同体理念为全球治理提供中国方案。"],"concepts":["多极化","经济全球化","区域集团化","世界贸易组织","人类命运共同体"],"cn":"中国坚持和平发展道路，推动共建\"一带一路\"，参与全球治理体系改革，成为多极化世界中重要的稳定力量。"}],"polityInfo":{"波斯帝国":{"t":"前550—前330年","d":"居鲁士建立，大流士一世确立君主专制与行省制度，修建驿道、统一货币，地跨亚欧非三洲。前330年被亚历山大所灭。","cn":"波斯帝国的行省制与驿道体系，是古代世界最早的大规模国家治理实验之一，与秦汉的郡县制并列为早期帝国治理典范。"},"亚历山大帝国":{"t":"前336—前323年","d":"亚历山大东征灭波斯帝国，兵锋直抵印度河流域，建立地跨欧亚非的帝国。帝国短暂瓦解，但开启了\"希腊化时代\"，希腊文化与东方文化广泛交融。","cn":"亚历山大东征打通了欧亚大陆东西通道，丝绸等中国物产经中亚西传的路线此后逐渐成形。"},"罗马共和国":{"t":"前509—前27年","d":"贵族共和政体，元老院、执政官与公民大会分权。颁布《十二铜表法》，成文法由此开端。经布匿战争等扩张，称霸地中海。","cn":"罗马共和制与罗马法（万民法、自然法）是西方法治传统源头，与中华法系的礼法合一形成鲜明对照。"},"罗马帝国":{"t":"前27—476年","d":"屋大维建立元首制，2世纪时地跨欧亚非，地中海成为罗马\"内海\"。1世纪基督教产生，313年米兰敕令承认其合法。395年帝国分裂，476年西罗马灭亡。","cn":"罗马帝国与东汉同处古典帝国鼎盛期，分别雄踞地中海与东亚；《后汉书·西域传》记载了\"大秦\"（罗马）。"},"拜占庭帝国":{"t":"395—1453年","d":"东罗马帝国，以君士坦丁堡为都。查士丁尼时期编纂《查士丁尼民法大全》，集罗马法之大成。保存大量古典文化典籍，1453年被奥斯曼帝国攻灭。","cn":"拜占庭是丝绸之路西端重要节点，其金币\"索里德\"长期是国际贸易硬通货；中国史书称其为\"拂菻\"。"},"奥斯曼帝国":{"t":"1299—1922年","d":"1453年攻陷君士坦丁堡灭拜占庭，控制亚欧商路要冲，地跨三洲。对过境商品课以重税，客观上促使西欧人寻找通往东方的新航路。","cn":"奥斯曼阻断传统商路是新航路开辟的动因之一；中国西北的陆上丝路贸易因此改道，海上贸易地位上升。"},"法兰克王国":{"t":"481—843年","d":"克洛维建立，皈依基督教获得教会支持。查理曼时期版图鼎盛，800年加冕\"罗马人的皇帝\"。843年《凡尔登条约》三分帝国，奠定法、德、意雏形。","cn":"同时期中国正值隋唐盛世，法兰克王国是西欧封建制度的起点。"},"神圣罗马帝国":{"t":"962—1806年","d":"奥托一世加冕建立，名义上统治中欧，实则诸侯林立、皇权衰弱，伏尔泰称其\"既不神圣，也非罗马，更非帝国\"。","cn":"与同期中国的中央集权大一统形成强烈反差，是理解中西方政治传统差异的典型样本。"},"基辅罗斯":{"t":"882—1240年","d":"东斯拉夫人建立的国家，988年接受东正教，成为东正教文明圈的重要成员。后被蒙古金帐汗国征服，莫斯科公国逐渐兴起。","cn":"罗斯与拜占庭、阿拉伯的贸易中可见中国丝绸与瓷器；元代与钦察汗国（金帐汗国）往来密切。"},"蒙古帝国":{"t":"1206—1368年","d":"铁木真统一草原建立大蒙古国，三次西征建立横跨欧亚的庞大帝国，1258年攻陷巴格达灭阿拉伯帝国。帝国后来分裂为元朝与四大汗国。","cn":"元朝是中国历史上首个由少数民族建立的大一统王朝，疆域空前；蒙古西征打通欧亚，马可·波罗来华，东西交流空前活跃。"},"金帐汗国":{"t":"1242—1502年","d":"蒙古西征后建立，统治罗斯诸国两百余年，对俄罗斯中央集权国家的形成有深远影响。","cn":"与元朝同属蒙古帝国体系，是欧亚大陆东西两端政治联动的例证。"},"帖木儿帝国":{"t":"1370—1507年","d":"帖木儿在中亚建立强权，一度进攻奥斯曼帝国并计划东征明朝，帝国以撒马尔罕为都，商业与文化繁荣。","cn":"帖木儿曾拘留明朝使节，其继承者与明朝恢复朝贡往来，是中亚与明朝关系的重要一环。"},"孔雀帝国":{"t":"前324—前185年","d":"旃陀罗笈多建立，阿育王时期基本统一印度次大陆，大力弘扬佛教，修建石柱、开凿岩壁，是印度历史上第一个统一大帝国。","cn":"阿育王时代佛教开始向中亚、东南亚传播，东汉时经丝绸之路传入中国。"},"笈多帝国":{"t":"320—550年","d":"印度古典文化的黄金时代，梵文文学、数学（发明\"零\"的概念）、天文学、雕塑艺术高度发达。","cn":"笈多时期的佛教艺术经中亚传入中国，深刻影响云冈、龙门石窟的造像风格。"},"德里苏丹国":{"t":"1206—1526年","d":"伊斯兰势力统治北印度三百余年，伊斯兰教与印度教文化在此碰撞融合。","cn":"同期中国处于宋元时期，海上丝绸之路把印度洋贸易圈与南海贸易圈连为一体。"},"莫卧儿帝国":{"t":"1526—1857年","d":"巴布尔建立，阿克巴时期实行宗教宽容、加强中央集权，泰姬陵是其建筑艺术顶峰。19世纪沦为英国殖民地。","cn":"莫卧儿与中国明朝同属16—17世纪亚洲大帝国；中国瓷器大量输入印度，印度棉布也进入中国市场。"},"日本":{"t":"7世纪—今","d":"646年大化改新效仿唐制建立中央集权；1192年进入幕府统治；1868年明治维新走上资本主义道路，后走上军国主义扩张之路。","cn":"日本长期受中华文化影响，遣唐使、汉字、律令制度、佛教均由中土传入；近代日本侵华是中日关系最沉重的一页。"},"朝鲜":{"t":"7世纪—今","d":"新罗统一半岛后仿唐制建国，高丽王朝、朝鲜王朝相继，长期与中国保持宗藩关系。1910年沦为日本殖民地，1945年后分裂。","cn":"朝鲜半岛与中国山水相连，长期使用汉字、科举与儒学，是中华文化圈的核心成员。"},"越南":{"t":"10世纪—今","d":"曾长期为中国郡县，968年独立后仍保持朝贡关系，典章制度多仿中国。19世纪沦为法国殖民地。","cn":"越南北属时期长达千年，儒学、科举、汉字深刻影响其文化；近代同为殖民地半殖民地国家。"},"暹罗":{"t":"1238—今","d":"素可泰王朝建立，阿瑜陀耶、曼谷王朝相继。东南亚唯一未沦为殖民地的国家，通过改革保持独立。","cn":"暹罗长期与中国朝贡贸易，华人大量移居，是海上丝绸之路重要中转站。"},"英国":{"t":"——","d":"1688年光荣革命确立君主立宪制；18世纪60年代率先开始工业革命，19世纪成为\"世界工厂\"和最大殖民帝国。","cn":"英国是鸦片战争的发动者，用武力打开中国大门，中国由此逐步沦为半殖民地半封建社会。"},"法国":{"t":"——","d":"1789年大革命颁布《人权宣言》，1804年拿破仑称帝并颁布《民法典》，传播自由平等原则；1871年巴黎公社在此诞生。","cn":"法国是第二次鸦片战争与八国联军侵华的参与者；法国启蒙思想对近代中国知识分子影响深远。"},"美国":{"t":"——","d":"1776年《独立宣言》宣告建国，1787年宪法确立联邦制与三权分立。19世纪西部扩张，1861—1865年南北战争废除奴隶制，二战后成为超级大国。","cn":"美国是《望厦条约》的签订者；一战后期参战、二战中与中国同为反法西斯同盟国；1972年中美关系正常化。"},"苏联":{"t":"1922—1991年","d":"十月革命后建立世界上第一个社会主义国家。1922年成立苏联，经五年计划实现工业化，二战中是反法西斯主力，1991年解体。","cn":"苏联十月革命给中国送来马克思列宁主义；新中国成立初期\"一边倒\"，苏联援建的156项工程奠定工业化基础。"},"德国":{"t":"1871—今","d":"1871年普鲁士统一德意志，建立德意志帝国。两次世界大战的发动者，1990年两德统一。","cn":"德国强占胶州湾，把山东划为势力范围；一战中德国在山东的权益引发五四运动。"},"意大利":{"t":"1861—今","d":"1861年完成统一，文艺复兴的发源地；1922年墨索里尼建立法西斯政权，二战战败。","cn":"意大利是八国联军侵华成员之一；马可·波罗、利玛窦等意大利人推动了中西交流。"},"西班牙":{"t":"——","d":"15世纪末完成收复失地运动，率先开辟新航路，16世纪成为\"日不落\"殖民帝国，1588年\"无敌舰队\"被英国击败后衰落。","cn":"西班牙以马尼拉为据点经营大帆船贸易，把美洲白银大量输入中国，深刻影响明清货币经济。"},"葡萄牙":{"t":"——","d":"迪亚士、达·伽马开辟绕过好望角的东方航路，在非洲、印度、东南亚建立商站，是最早的殖民帝国之一。","cn":"1553年葡萄牙人租居澳门，澳门成为早期中西贸易与文化交汇的门户。"},"荷兰":{"t":"——","d":"17世纪成为\"海上马车夫\"，1602年成立东印度公司垄断东方贸易，是最早的资本主义商业帝国。","cn":"荷兰殖民者1624年侵占台湾，1662年被郑成功驱逐。"},"波兰":{"t":"——","d":"1569年波兰—立陶宛联邦成立，18世纪被俄普奥三次瓜分，一战后复国，二战中遭德国闪击。","cn":"波兰是最早承认新中国的国家之一，中波关系是新中国早期外交的组成部分。"},"印度":{"t":"——","d":"1947年印巴分治后独立，1950年成为共和国。长期是不结盟运动的重要成员。","cn":"印度是和平共处五项原则的共同倡导者之一（1954年中印联合声明）。"},"加拿大":{"t":"——","d":"原为法国、英国殖民地，1867年建立联邦，逐步获得独立地位，现为英联邦成员。","cn":"加拿大是八国联军侵华成员之一；1970年中加建交，早于中美建交。"},"澳大利亚":{"t":"——","d":"1770年英国宣布占有，1901年建立联邦。原住民在此生活数万年，殖民过程伴随严重迫害。","cn":"澳大利亚是八国联军侵华成员之一；1972年中澳建交。"},"巴西":{"t":"——","d":"1500年葡萄牙人到达，1822年独立建立帝国，1889年成立共和国。拉美面积最大的国家。","cn":"巴西是拉美最大的发展中国家，与中国同属金砖国家合作机制。"},"埃及":{"t":"——","d":"古埃及文明发源地，前3100年初步统一。曾先后被波斯、罗马、阿拉伯、奥斯曼统治，1922年名义独立，1952年纳赛尔革命后真正独立。","cn":"埃及是第一个与中国建交的阿拉伯和非洲国家（1956年）；苏伊士运河危机推动了不结盟运动。"},"墨西哥":{"t":"——","d":"阿兹特克文明所在地，1521年被西班牙征服，1821年独立。1910年革命后推行土地改革。","cn":"墨西哥是拉美重要国家，中墨同为发展中国家，经贸往来密切。"},"蒙古":{"t":"——","d":"1924年成立蒙古人民共和国，长期受苏联影响，1992年改称蒙古国。","cn":"蒙古历史上是中国的一部分（清代），1946年当时的中国政府承认其独立。"},"俄罗斯帝国":{"t":"1721—1917年","d":"彼得一世改革后跻身欧洲强国，19世纪成为横跨欧亚的庞大帝国，1861年废除农奴制，1917年二月革命中被推翻。","cn":"俄罗斯帝国通过《瑷珲条约》《北京条约》等割占中国150多万平方公里领土。"},"沙皇俄国":{"t":"1721—1917年","d":"彼得一世改革后跻身欧洲强国，19世纪成为横跨欧亚的庞大帝国，1861年废除农奴制，1917年二月革命中被推翻。","cn":"俄罗斯帝国通过《瑷珲条约》《北京条约》等割占中国150多万平方公里领土。"},"伊斯兰城邦":{"t":"7—13世纪","d":"阿拉伯帝国形成前后，西亚北非的伊斯兰政权与商业城邦，是东西方贸易与文化交流的枢纽。","cn":"阿拉伯商人经海路来华，把伊斯兰教、天文历法、医药带入中国，也把造纸术等西传。"}}},"stages":[{"id":"cn01","group":"中国","name":"先秦","range":"远古—前221年","tag":"中华文明起源与早期国家","y":-400,"p":"原始社会经历旧石器、新石器时代，仰韶、龙山、良渚等文化星罗棋布，呈现\"满天星斗、多元一体\"格局。夏朝建立王位世袭制，商朝实行内外服制，西周以分封制与宗法制互为表里，形成\"天子—诸侯—卿大夫—士\"的等级序列与\"家国同构\"的政治结构。春秋战国礼崩乐坏，各国相继变法（商鞅变法最彻底：废井田、开阡陌、行县制、重农抑商），郡县制逐步取代分封制，为大一统奠定制度基础。","e":"由采集渔猎转向农耕畜牧，形成南稻北粟格局。商周实行井田制（土地国有、集体耕作）；春秋战国铁犁牛耕出现并推广，井田制瓦解，封建土地私有制确立，出现自耕农与佃农。\"工商食官\"格局被打破，私商兴起，金属货币（布币、刀币、圜钱）广泛流通，城市与市集发展。","c":"甲骨文是目前所知中国最早的成熟文字，青铜礼器承载礼乐制度。春秋战国出现百家争鸣：儒家（孔子\"仁\"\"礼\"、孟子\"仁政\"、荀子\"隆礼重法\"）、道家（老子\"道法自然\"、庄子相对主义）、墨家（兼爱、非攻、尚贤）、法家（以法治国、中央集权），奠定中华思想文化的基本格局。《诗经》《楚辞》双峰并峙。","n":"华夏认同观念形成并不断强化，周边戎狄蛮夷与中原交往频繁，通过迁徙、通婚、战争与会盟走向交融。这既是民族交融的早期成果，也为统一多民族国家奠定了民族基础。","quotes":[{"t":"国之大事，在祀与戎。","s":"《中外历史纲要（上）》第一单元"},{"t":"民为贵，社稷次之，君为轻。","s":"《孟子》（选必·思想文化）"}],"exam":["分封制与宗法制的关系及对后世的影响","百家争鸣各派主张的比较与时代背景","春秋战国社会转型的表现（政治/经济/思想）"]},{"id":"cn02","group":"中国","name":"秦汉","range":"前221—220年","tag":"大一统国家的建立与巩固","y":-100,"p":"秦统一六国，创立皇帝制度、三公九卿制与郡县制，统一文字（小篆）、货币、度量衡与车轨，建立中国历史上第一个统一多民族封建国家。汉承秦制而有所损益：武帝设中朝（中外朝制度）削弱相权，颁推恩令解决王国问题，设刺史监察地方，用察举制选官，形成\"大一统\"的政治格局。","e":"重农抑商为基本国策。牛耕普及，代田法、区种法提高产量；汉武帝盐铁官营、均输平准，加强经济控制。张骞通西域后丝绸之路开通，中外贸易兴起；东汉豪强地主田庄经济发展，自给自足色彩浓厚。","c":"秦\"焚书坑儒\"；汉初行黄老无为、与民休息；武帝接受董仲舒建议\"罢黜百家，独尊儒术\"，儒学成为正统思想，此后成为中国传统文化的主流。造纸术（蔡伦改进）、天文历法（《太初历》）、医学（《黄帝内经》《伤寒杂病论》）成就突出；司马迁《史记》首创纪传体通史，班固《汉书》为第一部纪传体断代史。","n":"北击匈奴（卫青、霍去病），设河西四郡；张骞通西域，前60年设西域都护府，标志西域正式归属中央。南平百越，设郡县。统一多民族封建国家的版图与民族格局初步奠定，丝绸之路成为东西方交流的大动脉。","quotes":[{"t":"罢黜百家，独尊儒术。","s":"《中外历史纲要（上）》第二单元"},{"t":"（张骞）凿空，于是西北国始通于汉矣。","s":"《史记·大宛列传》（纲要上·丝绸之路）"}],"exam":["秦朝中央集权制度的构成与影响","汉代加强中央集权的措施（推恩令、刺史、中外朝）","儒学成为正统的原因与影响"]},{"id":"cn03","group":"中国","name":"魏晋南北朝","range":"220—589年","tag":"政权分立与民族交融","y":400,"p":"长期分裂、政权更迭频繁：三国鼎立→西晋短暂统一→东晋十六国→南北朝对峙。选官行九品中正制，中正官按家世品评人才，逐渐形成\"上品无寒门，下品无势族\"的门阀政治，士族垄断政权。北魏孝文帝改革（迁都洛阳、易服装、改汉姓、说汉话、通婚姻）推动鲜卑政权封建化与民族交融。","e":"北方战乱，人口大规模南迁，带来先进生产工具与技术，江南得到开发，为经济重心南移奠基。北魏行均田制（国家把无主荒地分配给农民，农民承担赋役）。寺院经济发展，依附人口增多。","c":"佛教、道教盛行，冲击儒学正统地位，出现儒佛道三教并存与论争（范缜《神灭论》反佛）。书法自觉（王羲之《兰亭序》\"天下第一行书\"）、绘画（顾恺之《女史箴图》）、石窟艺术（云冈、龙门、莫高窟）成就辉煌；贾思勰《齐民要术》总结北方农业生产经验，是世界农学名著。","n":"民族交融达到高潮：北方少数民族内迁，中原士族南渡，\"胡汉互化\"双向进行。北魏孝文帝改革是民族交融的典型；南方山区少数民族与汉族交往加强。这一时期的民族大交融，为隋唐统一与繁荣奠定了基础。","quotes":[{"t":"上品无寒门，下品无势族。","s":"《晋书·刘毅传》（纲要上·选官制度）"},{"t":"（孝文帝）诏不得以北俗之语言于朝廷。","s":"《魏书》（纲要上·北魏孝文帝改革）"}],"exam":["北魏孝文帝改革的内容与历史作用","江南开发的原因与影响（为经济重心南移奠基）","门阀政治与九品中正制的弊端"]},{"id":"cn04","group":"中国","name":"隋唐","range":"581—907年","tag":"繁荣与开放的时代","y":700,"p":"隋统一全国，创三省六部制（中书草拟、门下审议、尚书执行）与科举制，唐承隋制而完善之：三省分工明确、相互牵制，削弱相权强化皇权；科举以进士、明经两科为主，打破门阀垄断，扩大统治基础。前期出现\"贞观之治\"\"开元盛世\"；安史之乱（755—763）后藩镇割据、宦官专权、朋党之争，中央集权削弱。","e":"前期行均田制与租庸调制；780年唐德宗采纳杨炎建议行两税法，\"唯以资产为宗，不以丁身为本\"，按资产征税、一年分夏秋两次征收，简化税种、放松人身控制，是中国赋税制度的重大变革。曲辕犁、筒车推广，江南加速开发。长安、洛阳、扬州、益州商业繁荣，出现柜坊（存放钱财）与飞钱（汇兑），坊市制度严格。","c":"三教并行（尊道、礼佛、崇儒），韩愈倡导复兴儒学。唐诗鼎盛（李白浪漫、杜甫沉郁、白居易通俗），书法（颜真卿、柳公权）、绘画（阎立本、吴道子）成就斐然。雕版印刷术出现，火药用于军事，孙思邈《千金方》、唐高宗时《唐本草》是世界上最早由国家颁行的药典。","n":"民族政策开明：文成公主入藏（松赞干布），设安西、北庭都护府管理西域，册封回鹘、南诏首领。对外交往空前：遣唐使来华，鉴真东渡，玄奘西行，日本、新罗仿唐制改革，形成\"中华文化圈\"。唐朝是当时世界上最强盛的国家之一。","quotes":[{"t":"唯以资产为宗，不以丁身为本。","s":"《旧唐书·杨炎传》（纲要上·赋税制度）"},{"t":"（太宗）自古皆贵中华，贱夷狄，朕独爱之如一。","s":"《资治通鉴》（纲要上·民族关系）"}],"exam":["三省六部制的分工与特点","科举制的进步性与影响","两税法与租庸调制的比较（征税标准变化）","唐前期民族政策与对外交往的特点"]},{"id":"cn05","group":"中国","name":"宋元","range":"960—1368年","tag":"经济重心南移与科技高峰","y":1100,"p":"宋初\"重文轻武\"，设二府三司（中书门下掌行政、枢密院掌军事、三司掌财政）分割相权，派文官任知州并设通判监察，地方权力收归中央。元朝创行省制（中书省派驻地方的机构），设宣政院管理西藏及佛教事务，设澎湖巡检司管辖台湾，中央集权制度有新发展。","e":"商品经济空前繁荣：打破坊市界限与时间限制，出现早市、夜市与草市；北宋交子是世界上最早的纸币；设市舶司管理海外贸易，外贸税收成为重要财源。经济重心南移在南宋完成，\"苏湖熟，天下足\"。元代重修大运河（裁弯取直）、开辟海运，泉州成为世界第一大港。","c":"程朱理学兴起，朱熹集大成（\"存天理，灭人欲\"、格物致知），《四书章句集注》成为后世科举教科书，理学成为官方哲学。宋词（苏轼、李清照、辛弃疾）、元曲（关汉卿《窦娥冤》）、话本适应市民阶层需求。毕昇发明活字印刷术，指南针用于航海，火药武器广泛使用；沈括《梦溪笔谈》、郭守敬《授时历》成就突出。","n":"宋与辽、西夏、金长期并立，和战交替（澶渊之盟、绍兴和议），民族政权间的交往推动交融。元朝疆域空前辽阔，形成回族的前身（色目人与汉、蒙古等族通婚），西藏正式纳入中央行政管辖，统一多民族国家进一步发展。","quotes":[{"t":"苏湖熟，天下足。","s":"宋代谚语（纲要上·经济的发展）"},{"t":"为天地立心，为生民立命，为往圣继绝学，为万世开太平。","s":"张载（纲要上·思想文化）"}],"exam":["宋初加强中央集权的措施与三冗问题","经济重心南移的表现与原因","程朱理学的内容与影响","宋元科技成就及其外传"]},{"id":"cn06","group":"中国","name":"明清（鸦片战争前）","range":"1368—1840年","tag":"鼎盛与危机并存","y":1600,"p":"明太祖废丞相、权分六部，设内阁（票拟）作为顾问机构；清雍正设军机处（跪受笔录、承旨遵办），君主专制达到顶峰。八股取士（四书五经、八股文）束缚思想。明朝改土归流（取消土司、改派流官），清朝在西南大规模推行，加强对边疆的管理。","e":"高产作物（玉米、甘薯、马铃薯）传入并推广，人口激增（明中后期约1亿，清道光年间突破4亿）。商帮兴起（晋商、徽商），白银成为主要流通货币，工商业市镇繁荣，江南丝织业出现\"机户出资、机工出力\"的资本主义萌芽。重农抑商与闭关锁国（仅留广州十三行一口通商）严重阻碍社会转型。","c":"王阳明心学（\"致良知\"\"知行合一\"）盛行；明清之际出现进步思潮：黄宗羲\"天下为主，君为客\"、顾炎武\"经世致用\"、王夫之辩证法思想。李时珍《本草纲目》、徐光启《农政全书》、宋应星《天工开物》为总结性科技巨著；《红楼梦》是中国古典小说高峰，京剧形成。","n":"统一多民族国家版图奠定：设驻藏大臣（1727）、伊犁将军（1762）管辖西藏与新疆；郑成功收复台湾后清设台湾府（1684）；雅克萨之战后签《尼布楚条约》（1689），划定中俄东段边界；平定准噶尔与大小和卓叛乱。同时面临西方殖民势力东来的挑战。","quotes":[{"t":"耀兵异域，示中国富强。","s":"《明史·郑和传》（纲要上·海上交通）"},{"t":"天下为主，君为客。","s":"黄宗羲《明夷待访录》（纲要上·思想文化）"}],"exam":["明清君主专制强化的表现（内阁、军机处）","资本主义萌芽的产生条件与缓慢原因","闭关锁国政策的影响","清朝巩固统一多民族国家的措施"]},{"id":"cn07","group":"中国","name":"晚清","range":"1840—1912年","tag":"内忧外患与救亡图存","y":1880,"p":"两次鸦片战争（1840—1842、1856—1860）、甲午中日战争（1894—1895）、八国联军侵华（1900—1901）使中国逐步沦为半殖民地半封建社会，形成不平等条约体系。洋务运动（\"自强\"\"求富\"，甲午战败标志破产）、戊戌变法（103天，失败）、清末新政相继失败；辛亥革命推翻清王朝，结束两千多年君主专制制度，建立中华民国。","e":"自然经济逐步解体，中国被卷入资本主义世界市场。洋务企业（江南制造总局、福州船政局、轮船招商局、开平煤矿）开启近代工业；民族资本主义产生（19世纪六七十年代，受洋务运动诱导与外资刺激）并在甲午战后、一战期间出现\"短暂的春天\"。","c":"\"开眼看世界\"（林则徐、魏源《海国图志》\"师夷长技以制夷\"）→\"中体西用\"（洋务派）→维新思想（康有为《孔子改制考》、梁启超《变法通议》）→民主共和（孙中山三民主义）→新文化运动（民主与科学），思想解放层层深入。","n":"列强侵略与不平等条约体系（《南京条约》《马关条约》《辛丑条约》）；边疆危机：左宗棠收复新疆（1884设新疆行省）、甲午割台与反割台斗争、义和团运动\"扶清灭洋\"。中国在屈辱中被迫卷入世界体系。","quotes":[{"t":"师夷长技以制夷。","s":"魏源《海国图志》（纲要上·两次鸦片战争）"},{"t":"有田同耕，有饭同吃，有衣同穿，有钱同使。","s":"《天朝田亩制度》（纲要上·太平天国）"}],"exam":["列强侵华条约体系的形成过程","洋务运动的内容、失败原因与客观作用","戊戌变法与明治维新的比较","辛亥革命的历史意义与局限性"]},{"id":"cn08","group":"中国","name":"民国","range":"1912—1949年","tag":"新民主主义革命与民族独立","y":1930,"p":"北洋军阀统治（1912—1928）→国民政府形式统一（1928）→抗日战争（1931—1945）→解放战争（1946—1949）。中共1921年成立，1927年开辟\"农村包围城市、武装夺取政权\"的井冈山道路；1935年遵义会议确立毛泽东的领导地位；1949年建立新中国。","e":"民族工业在夹缝中曲折发展；抗战时期工业内迁（保存实力、支持抗战）；解放区实行土地改革（1947年《中国土地法大纲》，\"耕者有其田\"），激发农民革命与生产积极性。","c":"新文化运动（1915）高举民主与科学旗帜，后期传播马克思主义；五四运动（1919）标志新民主主义革命开端，无产阶级登上政治舞台；毛泽东思想在革命实践中逐步形成（《新民主主义论》等），1945年中共七大确立为党的指导思想。","n":"抗日战争是近代以来中国反抗外敌入侵第一次取得完全胜利的民族解放战争，中国战场是世界反法西斯战争的东方主战场，中国国际地位提高，成为联合国安理会常任理事国。","quotes":[{"t":"停止内战，一致抗日。","s":"《中外历史纲要（上）》局部抗战"},{"t":"红军不怕远征难，万水千山只等闲。","s":"毛泽东《七律·长征》（纲要上·长征）"}],"exam":["五四运动的历史意义","中国革命走农村包围城市道路的原因","遵义会议的历史地位","抗日战争胜利的原因与意义"]},{"id":"cn09","group":"中国","name":"新中国","range":"1949年至今","tag":"社会主义革命、建设与改革开放","y":1980,"p":"建立人民代表大会制度、中共领导的多党合作和政治协商制度、民族区域自治制度三大政治制度；1954年颁布第一部社会主义类型宪法。改革开放后推进国家治理体系和治理能力现代化，形成中国特色社会主义法律体系。","e":"土地改革（1950—1952）→三大改造（1956年完成，社会主义制度建立）→一五计划（1953—1957，优先发展重工业，工业化起步）→人民公社化→家庭联产承包责任制（1978年后）→1992年确立社会主义市场经济体制目标→2001年加入WTO，深度融入经济全球化。","c":"\"百花齐放、百家争鸣\"方针；两弹一星（1964原子弹、1967氢弹、1970东方红一号）；袁隆平杂交水稻、屠呦呦青蒿素；1977年恢复高考；中国特色社会主义理论体系（邓小平理论、\"三个代表\"、科学发展观、习近平新时代中国特色社会主义思想）。","n":"独立自主的和平外交：和平共处五项原则（1953）、万隆会议\"求同存异\"（1955）、1971年恢复联合国合法席位、1972年中美关系正常化、1979年中美建交；新时代共建\"一带一路\"，推动构建人类命运共同体。","quotes":[{"t":"我们的会议是一个全国人民大团结的会议。","s":"毛泽东在全国政协一届全体会议上的开幕词（纲要上）"},{"t":"境内各民族一律平等，实行团结互助。","s":"《共同纲领》（选必一·民族政策）"}],"exam":["新中国三大政治制度的确立","一五计划的特点与意义","家庭联产承包责任制的作用","改革开放的历史进程与成就"]},{"id":"wd01","group":"世界","name":"古代文明","range":"—476年","tag":"多元起源与早期帝国","y":-300,"p":"西亚两河流域、北非尼罗河流域、南亚印度河与恒河流域、中国黄河长江流域、欧洲爱琴海地区因生产力发展与社会分工，先后产生国家与文字，呈现多元起源特征。波斯帝国、亚历山大帝国、罗马帝国先后建立地跨欧亚非的大帝国，行省制、君主专制与官僚体系成为早期帝国的治理方式。","e":"农业与畜牧业的出现使人类从食物采集者变为生产者（\"农业革命\"）。西亚《汉谟拉比法典》维护私有财产与奴隶制度；古希腊工商业与海外贸易发达；罗马以奴隶劳动为基础的奴隶制经济繁荣，后期因奴隶来源枯竭而衰落。","c":"楔形文字、埃及象形文字、甲骨文、玛雅文字各成体系。古希腊哲学（苏格拉底、柏拉图、亚里士多德）、史学（希罗多德《历史》）、文学（《荷马史诗》）成就辉煌；雅典民主政治（公民大会、抽签选举、陶片放逐法）是西方民主政治的源头。罗马法从《十二铜表法》发展到《民法大全》，\"法律面前人人平等\"影响深远。","n":"（与中国同期）中国夏商周文明独立起源，甲骨文与青铜礼乐自成体系；丝绸之路前身的东西方通道逐步形成，农耕文明与游牧文明在冲突与交流中互动。","quotes":[{"t":"法律面前人人平等。","s":"罗马法原则（《中外历史纲要（下）》古代世界的帝国）"},{"t":"人是万物的尺度。","s":"普罗泰戈拉（纲要下·古代希腊）"}],"exam":["雅典民主政治的特点与局限","罗马法的发展历程与影响","古代文明多元特点的形成原因"]},{"id":"wd02","group":"世界","name":"中古时期","range":"476—1500年","tag":"区域文明的独立发展","y":1000,"p":"西欧封君封臣制（附庸只对直接领主效忠，\"我的附庸的附庸不是我的附庸\"）与王权有限并存，基督教会拥有强大政治权力。拜占庭帝国延续罗马法统（《罗马民法大全》）；阿拉伯帝国、奥斯曼帝国相继崛起；日本大化改新（646）后仿唐建制，12世纪起进入幕府统治。","e":"西欧庄园经济自给自足，农奴依附于领主；中后期城市复兴（10—11世纪起），市民阶层壮大，通过赎买或起义争取自治，大学兴起。阿拉伯商人主导印度洋贸易，连接欧亚非。","c":"基督教会在西欧占支配地位，控制文化教育；阿拉伯人保存并传播古希腊罗马文化，翻译运动功不可没；南亚笈多文明、东亚儒学文化圈；美洲玛雅、阿兹特克、印加文明独立发展（玉米农业、金字塔、太阳历）。","n":"（与中国同期）隋唐宋元文明高度发达；遣唐使、阿拉伯商人把中国与中古世界联结，四大发明（造纸、印刷、火药、指南针）陆续西传，深刻影响世界。","quotes":[{"t":"我的附庸的附庸不是我的附庸。","s":"西欧中世纪谚语（纲要下·中古时期的欧洲）"},{"t":"城市的空气使人自由。","s":"西欧中世纪谚语（纲要下·城市自治）"}],"exam":["西欧封君封臣制与庄园经济的关系","中世纪城市自治的意义","阿拉伯帝国在文化交流中的作用"]},{"id":"wd03","group":"世界","name":"近代","range":"1500—1900年","tag":"资本主义制度确立与世界市场形成","y":1800,"p":"英（1640—1688）、美（1775—1783）、法（1789—1794）经革命确立资本主义制度，分别形成君主立宪制、总统共和制、议会共和制。19世纪资本主义制度在全球扩展：俄国1861年农奴制改革、日本1868年明治维新、德意志与意大利统一。","e":"新航路开辟（迪亚士、达·伽马、哥伦布、麦哲伦）引发商业革命与价格革命，世界市场开始形成。两次工业革命（18世纪60年代蒸汽时代、19世纪六七十年代电气时代）极大提高生产力，工厂制度确立，资本主义世界市场最终形成（1884年柏林会议瓜分非洲）。","c":"文艺复兴（14—16世纪，人文主义）→宗教改革（1517年马丁·路德）→科学革命（哥白尼日心说、牛顿力学）→启蒙运动（理性主义、三权分立、社会契约、人民主权）；1848年《共产党宣言》发表，马克思主义诞生，国际工人运动兴起（巴黎公社1871）。","n":"（与中国关联）西方列强殖民扩张，1840年鸦片战争打开中国大门；中国被卷入资本主义世界市场，沦为半殖民地半封建社会，被迫开始近代化探索。","quotes":[{"t":"人不能像走兽那样生活，应该追求知识和美德。","s":"但丁（纲要下·文艺复兴）"},{"t":"全世界无产者，联合起来！","s":"《共产党宣言》（纲要下·马克思主义诞生）"}],"exam":["新航路开辟的原因、条件与影响","两次工业革命的比较与影响","文艺复兴、宗教改革、启蒙运动的递进关系","资本主义制度确立的多样性"]},{"id":"wd04","group":"世界","name":"现代","range":"1900年至今","tag":"战争、革命与全球化","y":1970,"p":"两次世界大战（1914—1918、1939—1945）与凡尔赛—华盛顿体系、雅尔塔体系；1917年俄国十月革命建立第一个社会主义国家；二战后冷战（1947年杜鲁门主义）与两极格局，1991年苏联解体后世界走向多极化，和平与发展成为时代主题。","e":"1929—1933年大危机与罗斯福新政（国家干预经济）；第三次科技革命（原子能、计算机、航天、生物）；经济全球化与区域集团化（欧盟1993、WTO1995）；福利国家建设与\"滞胀\"后的新自由主义调整。","c":"现代主义文学艺术（意识流、荒诞派）；相对论与量子论奠定现代物理基础；信息技术革命（互联网）深刻改变人类生活；人类面临气候变暖、贫富分化、恐怖主义、公共卫生等共同挑战，构建人类命运共同体成为时代呼唤。","n":"（与中国关联）中国是一战战胜国却受不公待遇，成为五四运动的导火索；中国是二战东方主战场；新中国从\"一边倒\"到全方位外交，1971年恢复联合国合法席位，2001年加入WTO，日益走近世界舞台中央。","quotes":[{"t":"我们唯一的恐惧就是恐惧本身。","s":"罗斯福就职演说（纲要下·罗斯福新政）"},{"t":"和平与发展是当今时代的主题。","s":"邓小平（纲要下·当代世界发展）"}],"exam":["两次世界大战的比较与战后国际秩序","冷战的表现与影响","经济全球化的表现与问题","苏联社会主义建设的经验教训"]}],"journeys":[{"id":"zhangqian","name":"张骞出使西域","era":"西汉","years":"前138年、前119年","y":-120,"tint":"#9e2a2b","desc":"汉武帝为联合大月氏夹击匈奴，两次派张骞出使西域。虽未达成军事同盟，却打通了中原与西域的通道，史称\"凿空\"，为丝绸之路的开辟奠定基础。","quote":"「张骞通西域，使汉朝与西域各国建立起直接联系，中原与西域的交通由此畅通。」","knowledge":[{"t":"凿空","d":"张骞两次西行，第一次被匈奴扣留十余年仍持汉节不失。司马迁称其\"凿空\"，即开通了中原通往西域的道路。","q":"教材称张骞通西域为\"凿空\"之举。","kb":[10]},{"t":"河西四郡","d":"汉武帝在河西走廊设武威、张掖、酒泉、敦煌四郡，既隔断匈奴与羌人的联系，又保障了通往西域的走廊。","q":"河西四郡的设置是西汉经营西域的重要步骤。","kb":[2,35]},{"t":"西域都护府","d":"公元前60年，西汉设西域都护府，管理西域军政事务，标志西域正式归属中央政权。","q":"西域都护府是中央王朝在西域设立的最高军政机构。","kb":[2,35]},{"t":"丝绸之路","d":"从长安经河西走廊、西域，通往中亚、西亚乃至地中海沿岸的商路。中国的丝绸、瓷器西传，西域的葡萄、苜蓿、良马东来。","q":"丝绸之路是古代东西方经济文化交流的重要通道。","kb":[10,31]},{"t":"中原与西域物产交流","d":"西域的葡萄、石榴、苜蓿、胡桃传入中原；中原的丝绸、铁器、凿井技术传到西域，丰富了双方的物质生活。","q":"物产与技术的双向流动是丝绸之路的直接成果。","kb":[10]}],"topics":["西域","丝绸之路","河西走廊","匈奴","西域都护府","敦煌"],"pts":[["长安",108.9,34.3,"出发点，西汉都城","建元二年（前138年），张骞应募率百余人从长安出发西行。","长安是西汉的政治与经济中心，也是丝绸之路的东方起点。"],["陇西",104.6,35.0,"经河西走廊东端","出陇西郡后进入匈奴控制区，张骞一行被匈奴扣留。","西汉在陇西设郡，是控制西北的前沿。"],["敦煌",94.7,40.1,"河西四郡之一","敦煌是丝绸之路南北两道的分合点，西出阳关、玉门关即入西域。","敦煌莫高窟后来成为中外文化交流的艺术宝库。"],["楼兰",89.8,40.5,"西域东部门户","楼兰扼守罗布泊西岸，是汉朝通西域的必经之地。","楼兰地处丝绸之路要冲，汉与匈奴曾长期争夺。"],["龟兹",82.9,41.7,"天山南麓绿洲国","龟兹是西域大国，后设西域都护府于乌垒，临近龟兹。","龟兹乐舞传入中原，是中外艺术交流的例证。"],["疏勒",75.9,39.5,"今喀什，西域要冲","疏勒是丝绸之路南北两道在西端的会合点。","疏勒是西域通往中亚、南亚的枢纽。"],["大宛",71.0,40.5,"今费尔干纳，产汗血马","张骞建议汉武帝获取大宛良马，后引发李广利伐大宛。","大宛的汗血马（天马）是汉朝渴求的战略资源。"],["康居",66.0,39.5,"中亚游牧政权","康居地处锡尔河以北，是张骞联络的对象之一。","康居是中亚草原丝绸之路上的重要势力。"],["大月氏",67.0,37.0,"原居河西，西迁阿姆河北","张骞抵达大月氏时，其已安居乐业，不愿再与匈奴为敌。","大月氏西迁是匈奴扩张引发的民族迁徙的一环。"]],"still":true},{"id":"xuanzang","name":"玄奘西行求法","era":"唐","years":"627—645年","y":630,"tint":"#a67c1a","desc":"玄奘为求佛法真义，孤身西行五万里，历经百余国抵达天竺那烂陀寺研习。归国后译经1335卷，口述《大唐西域记》，成为研究中亚南亚史地的珍贵文献。","quote":"「玄奘西行，历时十余年，行程五万余里，带回佛经六百余部。」","knowledge":[{"t":"《大唐西域记》","d":"玄奘口述、弟子辩机笔录，记载亲历的110个国家与传闻的28个国家，是研究中亚南亚历史地理的重要文献。","q":"《大唐西域记》是研究古代中亚、南亚史地的珍贵资料。","kb":[10]},{"t":"唐朝的开放","d":"唐朝实行开明的对外政策，长安汇集各国使节、商人、僧侣，成为国际性大都会。","q":"唐朝对外交通发达，与周边国家交往频繁。","kb":[10]},{"t":"佛教中国化","d":"佛教自汉代传入，经魏晋南北朝发展，唐代形成天台宗、华严宗、禅宗等本土宗派。","q":"佛教在中国传播过程中逐渐中国化。","kb":[7]},{"t":"玄奘译经","d":"玄奘主持译经75部1335卷，提出\"五种不翻\"原则，译笔严谨，开创中国佛经翻译的新阶段。","q":"玄奘是中国佛经翻译史上的集大成者。","kb":[32]},{"t":"中印文化交流","d":"玄奘把中国的《道德经》译为梵文传入印度，也把印度的因明学、天文学带回中国。","q":"中印文化交流是双向的。","kb":[10]}],"topics":["玄奘","丝绸之路","佛教","唐","天竺","那烂陀"],"pts":[["长安",108.9,34.3,"出发，唐都","贞观元年（627年），玄奘为求佛法真义私自出关西行。","长安是唐代佛教中心，也是丝绸之路的起点。"],["凉州",102.6,37.9,"河西重镇，险被滞留","凉州都督曾奉命阻拦玄奘出关，玄奘昼伏夜行。","凉州是河西走廊的政治军事重镇。"],["瓜州",95.8,40.5,"偷渡玉门关","玄奘在瓜州得胡人石槃陀引路，夜渡瓠芦河出玉门关。","唐初严禁百姓出关，玄奘属于\"偷渡\"。"],["高昌",89.5,42.9,"高昌王麴文泰结为兄弟","高昌王欲留玄奘，玄奘绝食三日，王乃资送西行。","高昌是西域汉人政权，后为唐所灭设西州。"],["龟兹",82.9,41.7,"翻越天山","玄奘在此讲经，与龟兹高僧辩论。","龟兹是西域佛教中心之一。"],["碎叶",75.2,42.8,"西突厥属地","玄奘经碎叶见到西突厥统叶护可汗，得以顺利西行。","碎叶城是唐代安西四镇之一，相传李白出生于此。"],["撒马尔罕",66.9,39.6,"中亚名城","玄奘记其为\"飒秣建\"，是粟特人的商业中心。","粟特人是丝绸之路上最活跃的商人群体。"],["巴米扬",67.8,34.8,"大佛所在地","玄奘记巴米扬有立佛高百余尺，是当时世界最大的佛像之一。","巴米扬大佛是佛教艺术的杰作。"],["那烂陀寺",85.4,25.1,"天竺最高佛学府","玄奘在那烂陀寺学习五年，后主持讲席，被尊为\"三藏法师\"。","那烂陀寺是古印度最高的佛教学府。"]]},{"id":"jianzhen","name":"鉴真东渡","era":"唐","years":"743—753年","y":750,"tint":"#3f7a6b","desc":"鉴真应日本僧人邀请六次东渡，前五次或遭风浪或受阻挠，双目失明仍矢志不渝，第六次成功抵达，在奈良建唐招提寺，传播佛法、医药、建筑与艺术。","quote":"「鉴真东渡，前后历时十二年，六次起航，五次失败。」","knowledge":[{"t":"遣唐使","d":"日本先后派出十几批遣唐使来华，学习唐朝制度、文化、技术，是中日文化交流的高峰。","q":"遣唐使把唐朝的典章制度、文化技术带回日本。","kb":[10]},{"t":"唐招提寺","d":"鉴真主持修建，其金堂是典型的唐代建筑风格，被日本视为国宝。","q":"唐招提寺是唐代建筑艺术在日本的代表。","kb":[10]},{"t":"鉴真与医药","d":"鉴真精通医术，到日本后传授医药知识，被日本奉为医药始祖。","q":"鉴真东渡带去的不只是佛法，还有中国的医药与工艺。","kb":[8]},{"t":"唐朝文化的辐射","d":"日本的政治制度（大化改新）、文字（假名）、建筑、服饰都深受唐朝影响。","q":"唐朝是当时东亚文化圈的中心。","kb":[10,32]}],"topics":["鉴真","遣唐使","唐","日本","奈良","佛教"],"pts":[["扬州",119.4,32.4,"出发地，大明寺","天宝元年（742年），日本僧人荣睿、普照到扬州请鉴真东渡。","扬州是唐代东南第一大都会、海上丝绸之路的起点之一。"],["明州",121.5,29.9,"今宁波，出海港","鉴真前几次东渡多从明州一带出海，均遇风浪折返。","明州是唐代重要的对外贸易港口。"],["冲绳",127.7,26.2,"漂流至南方诸岛","第五次东渡遇飓风，漂流至振州（今海南）一带。","当时航海技术有限，东渡风险极大。"],["九州",130.4,31.6,"登陆日本","天宝十二载（753年），鉴真第六次东渡成功，抵达日本九州。","鉴真抵日时已双目失明。"],["奈良",135.8,34.7,"终点，建唐招提寺","鉴真在奈良东大寺设坛授戒，后建唐招提寺，764年圆寂于此。","奈良是日本奈良时代的都城，仿唐长安城布局。"]]},{"id":"zhenghe","name":"郑和下西洋","era":"明","years":"1405—1433年","y":1410,"tint":"#4a6fa5","desc":"明成祖至宣德年间，郑和率两百余艘宝船七下西洋，最远抵达非洲东海岸，是当时世界规模最大的远洋航行，比欧洲航海家的远航早半个多世纪。","quote":"「郑和七下西洋，先后到达亚非三十多个国家和地区。」","knowledge":[{"t":"七下西洋","d":"1405—1433年，郑和奉命七次远航，每次船队两百余艘、两万余人，规模空前。","q":"郑和下西洋是世界航海史上的壮举。","kb":[10,31]},{"t":"朝贡贸易","d":"郑和远航以\"厚往薄来\"为原则，重在宣扬国威，不计经济效益，给明朝财政带来负担。","q":"朝贡贸易的政治意义大于经济意义。","kb":[10]},{"t":"领先欧洲","d":"郑和首航（1405）比哥伦布（1492）早87年，比达·伽马（1498）早93年。","q":"郑和下西洋的时间远早于欧洲的地理大发现。","kb":[22]},{"t":"最远到达","d":"郑和船队最远到达非洲东海岸和红海沿岸，可能到过今肯尼亚马林迪。","q":"郑和下西洋的航程覆盖亚非两洲。","kb":[31]},{"t":"海禁与转向","d":"明中后期实行海禁，远航停止，中国逐渐从海洋退却；同一时期欧洲开始海外扩张。","q":"郑和之后，中国航海事业由盛转衰。","kb":[10]}],"topics":["郑和","明朝","西洋","海上丝绸之路","朝贡贸易","宝船"],"pts":[["刘家港",121.1,31.4,"起航港，今太仓","永乐三年（1405年），郑和率船队从刘家港出发首航。","刘家港是明代长江口的出海良港。"],["占城",109.2,13.8,"今越南南部","郑和船队在此补给，占城是南海航线的要站。","占城是明朝的藩属国之一。"],["满剌加",102.2,2.2,"今马六甲，设官厂","郑和在满剌加设立\"官厂\"（仓库），作为远航的中转基地。","满剌加扼守马六甲海峡，是东西交通要冲。"],["苏门答腊",98.7,3.6,"旧港宣慰司","郑和在此平定海盗陈祖义，设旧港宣慰司。","旧港宣慰司是明朝在南洋设立的行政机构。"],["锡兰",80.0,7.5,"今斯里兰卡，立布施碑","郑和在锡兰立布施碑，用汉、泰米尔、波斯三种文字书写。","布施碑是郑和下西洋和平往来的实证。"],["古里",75.8,11.3,"今印度卡利卡特，中转站","古里是郑和每次远航的必经之地，在此立碑纪念。","古里是印度洋贸易的重要港口。"],["忽鲁谟斯",56.3,27.1,"波斯湾门户","忽鲁谟斯是当时东西方贸易的枢纽，郑和船队曾多次到此。","忽鲁谟斯是波斯湾最重要的商港。"],["麻林地",40.1,-3.2,"今肯尼亚马林迪，最远点","郑和船队最远抵达非洲东海岸，带回长颈鹿（\"麒麟\"）。","长颈鹿被当作\"麒麟\"进献，成为中外交流的佳话。"]]},{"id":"longmarch","name":"红军长征","era":"民国","years":"1934年10月—1936年10月","y":1935,"tint":"#9e2a2b","desc":"第五次反\"围剿\"失利后，中央红军被迫战略转移，历时两年、纵横十余省、行程二万五千里。遵义会议确立毛泽东的领导地位，是党的历史上生死攸关的转折点。","quote":"「红军不怕远征难，万水千山只等闲。」——毛泽东《七律·长征》","knowledge":[{"t":"遵义会议","d":"1935年1月，中共中央在遵义召开政治局扩大会议，纠正\"左\"倾错误，确立毛泽东在党和红军中的领导地位。","q":"遵义会议是党的历史上一个生死攸关的转折点。","kb":[15]},{"t":"长征精神","d":"把全国人民和中华民族的根本利益看得高于一切，坚定革命的理想和信念，坚信正义事业必然胜利。","q":"长征精神是中华民族精神的重要组成部分。","kb":[15]},{"t":"三大主力会师","d":"1936年10月，红一、二、四方面军在甘肃会宁、静宁将台堡会师，长征胜利结束。","q":"三大主力会师标志长征取得完全胜利。","kb":[15]},{"t":"长征的意义","d":"长征保存了党和红军的基干力量，播下了革命种子，铸就了长征精神，打开了中国革命的新局面。","q":"长征是宣言书、宣传队、播种机。","kb":[15]}],"topics":["长征","遵义会议","红军","毛泽东","陕北","会宁"],"pts":[["瑞金",116.0,25.9,"中央苏区首府，出发","1934年10月，中央红军8.6万人从瑞金等地出发，开始战略转移。","瑞金是中华苏维埃共和国临时中央政府所在地。"],["湘江",111.0,25.6,"血战湘江，损失惨重","1934年11—12月，红军在湘江战役中由8.6万人锐减至3万余人。","湘江战役是长征中最惨烈的一战。"],["通道",109.8,26.2,"转兵贵州","危急关头，毛泽东建议放弃北上湘西的原定计划，改向敌人力量薄弱的贵州前进。","通道转兵为遵义会议的召开创造了条件。"],["遵义",106.9,27.7,"遵义会议，历史转折","1935年1月，遵义会议确立毛泽东的领导地位，挽救了党、红军和中国革命。","遵义会议是党的历史上生死攸关的转折点。"],["赤水",105.8,28.6,"四渡赤水，摆脱围追","1935年1—3月，红军四次渡过赤水河，机动灵活地摆脱了几十万敌军的围追堵截。","四渡赤水是毛泽东军事指挥艺术的得意之笔。"],["金沙江",104.0,26.6,"巧渡金沙江","1935年5月，红军在皎平渡用7条小船，历时9天9夜巧渡金沙江，摆脱追兵。","巧渡金沙江跳出了敌人的包围圈。"],["泸定桥",102.2,29.9,"飞夺泸定桥","1935年5月，22名突击队员冒着弹雨攀铁索夺下泸定桥，为大部队打开通道。","飞夺泸定桥展现了红军的英勇无畏。"],["夹金山",102.7,30.9,"翻越第一座大雪山","1935年6月，红军翻越海拔4000多米的夹金山，许多战士长眠雪山。","雪山草地是长征最艰苦的路段。"],["草地",102.5,32.9,"过茫茫草地","1935年8月，红军穿越松潘草地，沼泽遍布、杳无人烟，牺牲惨重。","过草地是长征中最艰难的行程之一。"],["腊子口",103.9,34.1,"突破天险","1935年9月，红军攻克腊子口天险，打开北上甘南的通道。","腊子口是甘川交界的天然屏障。"],["吴起镇",108.2,36.9,"中央红军到达陕北","1935年10月，中央红军到达陕北吴起镇，与陕北红军会师，行程二万五千里。","吴起镇会师标志中央红军长征胜利结束。"],["会宁",105.1,35.7,"三大主力会师","1936年10月，红一、二、四方面军在会宁、将台堡会师，长征全部胜利。","三大主力会师标志长征取得完全胜利。"]]},{"id":"magellan","name":"麦哲伦船队环球航行","era":"世界·近代","years":"1519—1522年","y":1520,"tint":"#a67c1a","desc":"麦哲伦率船队从西班牙出发，绕过南美洲进入太平洋，麦哲伦死于菲律宾，剩余船员由埃尔卡诺带领继续西行返回西班牙，首次证明地圆说。","quote":"「这是人类历史上第一次环球航行，证明了地圆学说的正确。」","knowledge":[{"t":"新航路开辟","d":"15—16世纪，欧洲人开辟了从欧洲通往亚洲、美洲的新航路，世界开始连为一体。","q":"新航路开辟使世界开始连成一个整体。","kb":[22]},{"t":"地圆说","d":"麦哲伦船队环球航行成功，用实践证明了地球是圆的，冲击了教会的地心说。","q":"环球航行证明了地圆学说的正确性。","kb":[22]},{"t":"商业革命与价格革命","d":"新航路开辟后，欧洲贸易中心由地中海转移到大西洋沿岸，金银大量流入引发物价上涨。","q":"价格革命加速了西欧封建制度的解体。","kb":[22,23]},{"t":"殖民扩张的开始","d":"新航路开辟后，葡萄牙、西班牙率先走上殖民扩张道路，美洲、非洲、亚洲相继被卷入。","q":"新航路开辟揭开了欧洲殖民扩张的序幕。","kb":[22]},{"t":"麦哲伦海峡","d":"船队在南美南端发现沟通大西洋与太平洋的海峡，后命名为麦哲伦海峡。","q":"麦哲伦海峡是连接两大洋的重要航道。","kb":[22]}],"topics":["新航路开辟","麦哲伦","地圆说","西班牙","太平洋","殖民扩张"],"pts":[["塞维利亚",-6.0,37.4,"出发，西班牙","1519年9月，麦哲伦率5艘船、265人从西班牙出发。","塞维利亚是西班牙通往美洲贸易的唯一港口。"],["加那利群岛",-15.4,28.1,"补给","船队在此补给后横渡大西洋。","加那利群岛是通往美洲的中转站。"],["佛得角",-23.5,15.0,"沿非洲西岸南下","船队沿非洲西海岸南下，再转向南美。","佛得角是葡萄牙航海的重要据点。"],["里约",-43.2,-22.9,"南美东岸","1520年1月，船队抵达今里约热内卢湾。","葡萄牙人1500年到达巴西，西班牙与葡萄牙争夺南美。"],["麦哲伦海峡",-70.5,-52.4,"穿越南美南端","1520年10—11月，船队历时38天穿过海峡，进入太平洋。","海峡由此得名，是连接大西洋与太平洋的航道。"],["关岛",144.8,13.5,"横渡太平洋","船队横渡太平洋98天，食物与淡水耗尽，抵达关岛。","太平洋之名的由来：麦哲伦见风平浪静，称之为\"太平之海\"。"],["菲律宾",125.0,10.3,"麦哲伦战死","1521年4月，麦哲伦在宿务岛介入当地部落冲突被杀。","麦哲伦之死说明殖民扩张伴随暴力。"],["马鲁古",127.4,-0.9,"香料群岛","剩余船员抵达香料群岛，装载香料后西行绕过好望角回国。","香料贸易是新航路开辟的重要动因。"]]}],"bootPhase":{"s":"s_zhanguo_b2","k":"zhanguo","f":-296,"t":-279,"regions":[{"name":"关中（内史）","cat":"郡","paths":[[[[106.5,34.1],[106.5,33.9],[108.4,34.1],[109.9,34.0],[110.6,33.9],[110.6,34.2],[110.4,34.2],[110.5,34.4],[110.2,34.7],[110.6,35.6],[110.5,35.9],[108.7,35.8],[108.5,35.7],[108.6,35.5],[108.6,35.3],[107.7,35.2],[107.8,35.0],[107.2,34.9],[106.8,35.1],[106.5,35.1],[106.5,34.5],[106.7,34.4],[106.5,34.1]]]]},{"name":"上郡","cat":"郡","paths":[[[[108.2,36.6],[108.7,36.3],[108.5,35.7],[110.5,35.9],[110.4,37.0],[110.5,37.2],[108.9,37.1],[107.4,37.4],[107.3,36.9],[108.2,36.6]]]]},{"name":"河东郡","cat":"郡","paths":[[[[110.4,37.0],[110.4,36.0],[110.6,35.6],[110.3,35.0],[110.3,34.6],[110.8,34.6],[112.1,35.1],[112.1,35.3],[112.2,35.2],[112.2,36.2],[112.0,37.1],[110.5,37.2],[110.4,37.0]]]]},{"name":"上党郡","cat":"郡","paths":[[[[112.2,35.2],[112.8,35.2],[113.6,35.6],[113.7,36.3],[113.5,36.7],[113.8,36.9],[113.8,37.2],[112.9,37.0],[112.0,37.1],[112.2,36.2],[112.2,35.2]]]]},{"name":"代郡","cat":"郡","paths":[[[[113.0,40.4],[112.9,39.8],[112.4,39.7],[112.8,39.5],[112.7,39.1],[112.3,39.1],[111.9,39.6],[111.5,39.7],[111.4,39.4],[111.1,39.4],[111.2,39.3],[111.0,39.0],[111.0,38.8],[113.8,38.9],[114.0,39.1],[114.3,39.0],[114.5,39.2],[114.6,39.6],[114.4,39.6],[114.4,39.9],[113.9,40.0],[114.5,40.4],[114.3,40.4],[114.1,40.7],[114.1,40.5],[113.5,40.3],[113.0,40.4]]]]},{"name":"上谷郡","cat":"郡","paths":[[[[116.5,41.4],[113.9,41.5],[114.0,41.2],[113.8,41.1],[114.1,40.9],[114.3,40.4],[114.5,40.4],[113.9,40.0],[114.4,39.9],[114.4,39.6],[114.6,39.6],[114.3,39.1],[114.0,39.1],[113.8,39.0],[114.4,39.1],[114.7,38.9],[115.8,38.9],[116.2,39.1],[116.2,40.3],[116.5,41.4]]]]},{"name":"渔阳郡","cat":"郡","paths":[[[[117.3,39.0],[117.9,39.3],[118.3,39.2],[118.5,39.4],[118.2,39.5],[118.5,40.0],[118.2,40.1],[117.9,40.5],[118.1,40.7],[118.5,40.6],[118.9,40.7],[119.0,41.1],[119.2,41.3],[118.4,41.3],[118.3,41.4],[117.8,41.5],[116.5,41.4],[116.2,40.3],[116.2,39.1],[116.7,38.9],[117.3,39.0]]]]},{"name":"汉中郡","cat":"郡","paths":[[[[110.8,33.8],[110.1,33.6],[108.8,33.9],[108.0,33.7],[106.5,33.9],[106.5,33.5],[105.9,33.6],[105.7,33.4],[106.0,33.2],[105.9,33.0],[105.4,32.9],[105.5,32.7],[105.1,32.6],[104.4,32.7],[104.3,33.3],[104.4,33.3],[104.0,33.7],[103.5,33.7],[103.5,33.8],[103.2,33.5],[103.3,33.0],[102.9,32.7],[102.8,31.9],[104.5,32.2],[107.3,31.8],[109.5,31.8],[109.6,32.1],[109.5,32.4],[109.6,32.6],[110.2,32.6],[110.0,32.9],[109.8,32.9],[109.8,33.1],[109.4,33.1],[109.6,33.3],[110.0,33.1],[110.5,33.3],[110.9,33.1],[111.1,33.4],[110.8,33.8]]]]},{"name":"蜀郡","cat":"郡","paths":[[[[102.0,30.8],[101.7,30.4],[101.8,30.0],[103.1,29.2],[103.5,28.1],[103.9,28.3],[103.8,28.7],[104.4,28.6],[104.3,28.5],[104.5,28.2],[104.3,28.0],[104.5,28.0],[105.8,28.2],[105.7,28.9],[105.8,29.7],[105.7,30.5],[105.8,32.1],[105.1,32.1],[104.5,32.2],[102.8,31.9],[102.5,31.3],[102.0,30.8]]]]},{"name":"巴郡","cat":"郡","paths":[[[[105.7,28.4],[105.8,28.2],[106.7,28.4],[107.6,28.9],[108.7,28.3],[109.1,28.4],[109.3,28.7],[109.2,29.1],[109.1,29.4],[108.9,29.3],[108.9,29.6],[108.7,29.9],[108.4,29.8],[108.6,30.1],[108.4,30.5],[108.7,30.6],[108.8,30.5],[109.0,30.7],[109.3,30.5],[109.9,30.9],[110.1,30.8],[110.1,31.4],[109.5,31.8],[107.3,31.8],[105.8,32.1],[105.7,28.4]]]]},{"name":"辽西郡","cat":"郡","paths":[[[[119.8,40.2],[119.9,40.0],[120.5,40.2],[120.8,40.7],[121.0,40.7],[121.0,40.8],[121.5,40.9],[121.8,41.2],[121.7,41.7],[120.2,41.8],[119.4,41.5],[118.8,40.8],[119.3,40.5],[119.6,40.5],[119.8,40.2]]]]},{"name":"辽东郡","cat":"郡","paths":[[[[124.1,39.9],[124.1,41.2],[123.8,41.7],[122.7,41.8],[121.7,41.7],[121.8,41.2],[121.5,40.8],[121.8,40.9],[122.3,40.5],[121.2,39.5],[121.3,39.4],[121.7,39.3],[121.6,39.3],[121.7,39.1],[121.1,39.0],[121.1,38.8],[121.7,38.9],[121.7,39.0],[121.9,38.9],[122.4,39.4],[123.0,39.7],[123.7,39.8],[124.2,39.8],[124.1,39.9]]]]}],"polities":[{"name":"秦","role":"main","tint":"#3d3934","paths":[[[[108.5,35.7],[108.0,35.5],[107.6,35.5],[107.3,35.5],[107.2,36.0],[107.0,36.0],[105.2,35.9],[104.4,35.9],[103.7,35.5],[103.7,35.2],[104.2,34.9],[103.2,33.5],[103.3,33.0],[102.9,32.7],[103.0,32.3],[102.7,31.9],[102.7,31.5],[101.7,30.4],[101.8,30.0],[103.1,29.2],[103.5,28.1],[103.9,28.3],[103.8,28.7],[104.4,28.6],[104.3,28.5],[104.5,28.2],[104.3,28.0],[104.5,28.0],[106.7,28.4],[107.6,28.9],[108.7,28.3],[109.2,28.6],[109.3,28.9],[109.1,29.4],[108.9,29.3],[108.9,29.6],[108.7,29.9],[108.5,29.7],[108.4,29.8],[108.6,30.1],[108.4,30.4],[109.0,30.7],[109.3,30.5],[109.9,30.9],[110.1,30.8],[110.2,30.9],[110.1,31.4],[109.5,31.8],[109.6,32.1],[109.5,32.4],[109.6,32.6],[110.2,32.6],[110.0,32.9],[109.8,32.9],[109.8,33.1],[109.4,33.1],[109.6,33.3],[110.0,33.1],[110.9,33.2],[111.1,33.4],[110.4,33.9],[110.6,33.9],[110.6,34.2],[110.4,34.2],[110.5,34.4],[111.1,34.4],[111.1,34.8],[110.7,34.6],[110.2,34.7],[110.6,35.6],[110.4,36.0],[110.5,37.2],[108.9,37.1],[107.4,37.4],[107.3,36.9],[108.6,36.4],[108.7,36.0],[108.5,35.7]]]]},{"name":"魏","role":"rival","tint":"#7a4988","paths":[[[[113.7,36.3],[113.6,35.6],[112.8,35.2],[114.0,34.9],[113.9,34.5],[114.2,34.0],[115.0,34.0],[115.3,33.1],[116.5,33.4],[116.6,34.4],[116.4,34.7],[116.5,34.9],[116.8,34.9],[116.7,36.0],[116.9,36.2],[117.0,36.9],[116.7,37.8],[116.5,37.5],[116.3,37.6],[116.2,37.4],[116.0,37.3],[115.8,36.9],[115.4,36.6],[115.3,36.5],[115.4,36.1],[115.1,36.2],[114.9,36.0],[114.1,36.4],[113.7,36.3]]],[[[110.4,37.0],[110.4,36.0],[110.6,35.6],[110.3,35.0],[110.3,34.6],[110.8,34.6],[112.1,35.1],[112.1,35.3],[112.2,35.2],[112.2,36.2],[112.0,37.1],[110.5,37.2],[110.4,37.0]]]]},{"name":"赵","role":"rival","tint":"#b54434","paths":[[[[114.4,39.2],[114.7,40.2],[114.3,40.4],[114.1,40.7],[114.1,40.5],[113.4,40.3],[113.0,40.4],[112.7,40.2],[112.0,40.8],[110.9,40.5],[110.5,40.1],[111.2,39.3],[111.0,39.0],[110.9,38.5],[110.5,38.2],[110.8,37.6],[110.5,37.2],[111.1,37.2],[112.9,37.0],[113.8,37.2],[113.8,36.9],[113.5,36.7],[113.5,36.5],[114.7,36.1],[115.1,36.2],[115.3,36.1],[115.5,36.1],[115.3,36.5],[115.8,36.9],[116.0,37.3],[116.2,37.4],[116.3,37.6],[116.5,37.5],[116.7,37.8],[117.6,38.0],[117.4,38.6],[116.9,38.7],[116.5,39.1],[115.8,38.9],[114.8,38.9],[114.4,39.2]]]]},{"name":"韩","role":"rival","tint":"#d46b27","paths":[[[[110.5,34.4],[110.4,34.2],[110.6,34.2],[110.6,33.9],[111.1,33.4],[112.5,33.3],[114.2,33.4],[114.2,34.2],[113.9,34.5],[114.0,34.9],[112.8,35.2],[113.6,35.6],[113.7,36.3],[113.5,36.7],[113.8,36.9],[113.8,37.2],[112.9,37.0],[112.0,37.1],[112.2,36.2],[112.2,35.2],[112.1,35.3],[112.1,35.1],[112.5,35.0],[112.8,34.7],[112.2,34.5],[111.7,34.6],[111.6,34.8],[111.2,34.8],[111.1,34.4],[110.5,34.4]]]]},{"name":"周","role":"rival","tint":"#b8860b","paths":[[[[112.1,35.1],[111.7,35.0],[111.6,34.8],[111.7,34.6],[112.4,34.5],[112.8,34.7],[112.5,35.0],[112.1,35.1]]]]},{"name":"齐","role":"rival","tint":"#2b7270","paths":[[[[117.6,38.0],[117.4,37.8],[116.7,37.8],[117.0,36.9],[116.9,36.3],[117.7,36.4],[118.3,35.5],[118.5,34.6],[118.8,34.7],[118.9,35.0],[119.1,35.1],[119.6,35.6],[120.3,36.0],[120.1,36.1],[120.2,36.2],[120.4,36.2],[120.3,36.0],[120.7,36.1],[120.7,36.4],[121.0,36.5],[120.8,36.6],[121.6,36.8],[121.7,36.7],[122.0,37.0],[122.2,36.8],[122.5,36.9],[122.5,37.1],[122.7,37.4],[122.2,37.4],[122.2,37.6],[121.6,37.4],[120.7,37.8],[120.2,37.7],[120.2,37.6],[119.8,37.4],[119.7,37.1],[119.0,37.1],[118.5,37.2],[117.6,38.0]]]]},{"name":"鲁","role":"rival","tint":"#9c6b30","paths":[[[[116.7,35.0],[117.2,34.4],[117.4,34.6],[117.8,34.5],[118.0,34.7],[118.2,34.4],[118.5,34.6],[118.3,35.5],[117.7,36.4],[116.9,36.3],[116.7,36.0],[116.7,35.0]]]]},{"name":"楚","role":"rival","tint":"#2d6b3f","paths":[[[[109.7,31.6],[110.1,31.4],[110.1,30.8],[109.9,30.9],[109.3,30.5],[109.0,30.7],[108.4,30.4],[108.6,30.1],[108.4,29.8],[108.5,29.7],[108.7,29.9],[108.9,29.6],[108.9,29.3],[109.1,29.4],[109.3,28.9],[109.2,28.6],[108.7,28.3],[107.6,28.9],[107.5,27.6],[108.2,27.5],[108.8,27.0],[109.8,26.4],[109.9,26.2],[110.3,26.0],[110.6,26.3],[111.3,26.3],[111.2,25.9],[111.5,25.9],[111.0,25.0],[111.0,24.9],[111.4,25.1],[111.4,24.7],[111.6,24.6],[111.7,24.8],[112.1,24.8],[112.2,25.2],[112.7,25.1],[112.9,24.9],[113.0,25.2],[112.8,25.3],[113.2,25.5],[113.6,25.3],[113.9,25.4],[114.0,26.0],[114.2,26.1],[114.0,26.1],[114.1,26.6],[113.9,26.7],[113.9,27.4],[113.6,27.4],[113.6,27.6],[113.8,27.9],[114.2,28.3],[114.2,28.6],[115.5,28.6],[117.0,28.8],[118.4,28.5],[118.4,28.2],[118.8,28.2],[118.7,28.0],[120.6,29.2],[121.4,29.4],[122.0,29.1],[122.0,29.6],[121.8,29.6],[122.1,29.9],[121.7,30.0],[121.2,30.4],[121.1,30.6],[121.3,30.7],[121.2,30.8],[120.9,30.6],[121.1,30.8],[121.2,30.6],[121.4,31.3],[120.6,32.5],[120.2,33.4],[119.5,34.1],[119.2,34.6],[119.2,35.0],[119.7,35.1],[120.0,35.5],[120.1,35.9],[120.0,35.9],[119.1,35.1],[118.9,35.0],[118.8,34.7],[118.5,34.7],[118.4,34.4],[118.2,34.4],[118.2,34.5],[118.0,34.7],[117.8,34.5],[117.4,34.6],[117.2,34.4],[116.7,35.0],[116.8,34.9],[116.5,34.9],[116.5,33.4],[116.2,33.3],[115.3,33.1],[115.0,34.0],[114.8,34.1],[114.2,34.0],[114.2,33.4],[113.8,33.3],[111.1,33.4],[110.7,33.1],[110.5,33.3],[110.0,33.1],[109.6,33.3],[109.4,33.1],[109.8,33.1],[109.8,32.9],[110.0,32.9],[110.2,32.6],[109.6,32.6],[109.5,32.4],[109.6,32.1],[109.5,31.8],[109.7,31.7],[109.7,31.6]]],[[[119.3,34.8],[119.5,34.7],[119.3,34.8]]]]},{"name":"燕","role":"rival","tint":"#365880","paths":[[[[114.5,39.1],[115.1,38.9],[116.5,39.1],[116.8,38.8],[117.2,38.6],[117.7,39.3],[118.9,39.1],[119.3,39.4],[119.5,39.9],[120.5,40.2],[120.8,40.7],[121.0,40.7],[121.0,40.8],[121.8,40.9],[122.3,40.5],[121.2,39.5],[121.3,39.4],[121.7,39.3],[121.6,39.3],[121.6,39.1],[121.1,38.9],[121.2,38.7],[121.7,38.9],[121.7,39.0],[121.9,39.0],[122.3,39.4],[123.0,39.7],[123.7,39.8],[124.2,39.8],[124.1,41.2],[123.8,41.7],[122.7,41.8],[122.1,41.7],[120.1,41.7],[119.4,41.5],[119.1,41.3],[117.3,41.6],[116.8,41.4],[116.2,41.5],[115.5,41.4],[114.2,41.6],[113.9,41.5],[114.0,41.2],[113.8,41.1],[114.1,40.9],[114.3,40.4],[114.7,40.2],[114.5,39.1]]]]},{"name":"义渠","role":"rival","tint":"#7c6f64","paths":[[[[104.4,35.9],[107.0,36.0],[107.2,36.0],[107.3,35.5],[108.0,35.5],[108.5,35.7],[108.7,36.2],[108.6,36.4],[107.3,36.9],[107.4,37.4],[106.2,37.2],[106.2,37.9],[106.0,37.6],[105.7,37.7],[105.1,37.6],[104.4,37.1],[104.7,36.6],[104.4,35.9]]]]}]},"eraSummaries":{"zhanguo":"公元前403年周威烈王册命韩、赵、魏为诸侯（《资治通鉴》开篇），前386年田氏代齐，战国七雄（秦、楚、齐、燕、赵、魏、韩）并立争雄。各国推行变法、修筑长城、兴修水利，百家争鸣；秦经商鞅变法与并巴蜀后崛起，秦王嬴政自前230年至前221年十年间次第攻灭韩、赵、魏、楚、燕、齐，终结列国纷争。","qin":"秦灭六国，首次建立大一统的中央集权帝国，分天下为三十六郡（后增至四十余郡），推行书同文、车同轨、统一度量衡。蒙恬北逐匈奴收河套、筑长城与秦直道；南开灵渠平百越，置南海、桂林、象郡。前209年陈胜吴广起义，秦亡后楚汉相争。","xihan":"汉初郡国并行、与匈奴和亲；武帝北击匈奴，开河西走廊与丝绸之路，南平南越，东置朝鲜四郡，宣帝时设西域都护府。8 年王莽代汉建新，23 年新亡。","donghan":"光武中兴后定都洛阳。班超经营西域，窦宪勒石燕然，北匈奴西迁；蔡伦改进造纸术。中后期外戚宦官交替专权，党锢之祸后黄巾起义，董卓入京，群雄割据。","sanguo":"赤壁之战后形成魏、蜀、吴三足鼎立：曹魏据中原与西北并置西域长史，蜀汉据巴蜀与南中、诸葛亮数度北伐，孙吴据江东、荆南与交广。263 年魏灭蜀，265 年司马炎代魏建晋，280 年西晋灭吴。","xijin":"司马炎代魏建晋，280 年灭吴重归一统。分封宗室引发八王之乱，并州匈奴汉赵与巴蜀成汉先后割据；311 年永嘉之乱洛阳陷落，316 年长安失守西晋亡。","dongjin":"衣冠南渡，司马睿在建康重建晋室；北方汉赵于 319 年分裂为刘曜前赵与石勒后赵，与河西张氏前凉、代北拓跋代国、辽东慕容前燕、巴蜀成汉并立。329 年石勒灭前赵统一北方大部；后赵崩溃后形成前秦与前燕东西对峙；376 年前秦苻坚统一北方，383 年淝水之战败于谢玄北府兵后北方再分裂，鲜卑拓跋珪复国建北魏崛起。","nanbei":"420 年刘裕代晋建宋，南朝历宋、齐、梁、陈；北方北魏太武帝拓跋焘先后灭胡夏（431）、北燕（436）、北凉（439），于 439 年正式统一北方，结束五胡十六国。534 年北魏分裂为东魏、西魏，又分别为北齐、北周所代。","sui":"581 年杨坚代周建隋，589 年灭陈结束近三百年南北分裂。废郡存州（后改州为郡），创立三省六部与科举制，营建东都洛阳，开凿贯通南北的大运河，西破吐谷浑置河源、西海等郡；隋末三征高句丽引发群雄并起。","tang":"盛唐设安西、北庭、安北、安东、安南等都护府，长安是当时世界最大的都市；690—705 年武则天改唐为周（武周），定都神都洛阳。755 年安史之乱后，河西、陇右与西域先后陷于吐蕃，藩镇割据，直至 907 年朱温代唐。","wudai":"907 年朱温代唐，中原五十余年间后梁、后唐、后晋、后汉、后周五代更迭，南方及河东先后出现前蜀、后蜀、吴、南唐、吴越、闽、楚、南汉、荆南、北汉十国。936 年石敬瑭割燕云十六州予契丹，939 年安南脱离，为此后数百年边疆格局埋下伏笔。","beisong":"陈桥兵变后用近二十年平定荆湖、后蜀、南汉、南唐、吴越、北汉，结束五代十国；两次北伐失利，燕云十六州终为辽有，与辽、西夏、大理长期并立。经济文化高度繁荣。","nansong":"宋室南渡，以临安为行在，与金以淮河—大散关为界。北方蒙古崛起，1234 年宋蒙联军灭金后，蒙古连灭大理、吐蕃归附，南宋独支四十余年，终于崖山。","yuan":"1271 年忽必烈定国号为大元，1279 年崖山灭南宋一统全国。首次将西藏（宣政院辖地）、云南、漠北、东北纳入同一中央政权，设中书省与十行省，置澎湖巡检司，大都成为欧亚陆海贸易与文化交流枢纽。","ming":"洪武、永乐时设奴儿干都司、哈密卫、交趾布政司，郑和七下西洋；土木堡之变后收缩至长城、辽东，北御蒙古、东南抗倭；1616 年后金崛起，萨尔浒之战后辽东尽失。","qing":"1644 年入关后，历康熙、雍正、乾隆三朝逐步奠定版图：收台湾、定漠北、平青海、设驻藏大臣、平定天山南北。1840 年后屡遭列强侵略，外东北与伊犁西境割让。","roc":"1912 年辛亥革命终结二千年帝制，共和肇始。历经北洋军阀割据、护法运动、国民革命军北伐、十年建设、十四年抗日战争与台湾光复，至 1946—1949 年解放战争。","prc":"1949 年成立。改革开放以来经济高速发展，香港、澳门回归，成为世界第二大经济体。"}};
const KN=[{"color":"gold","title":"专题一·中国古代政治制度","site":"西安","era":"先秦·秦汉","points":["<b>早期国家</b>：夏商周，西周<b>分封制+宗法制+礼乐制</b>，贵族政治、家国同构。","<b>秦朝</b>：皇帝制度、三公九卿、<b>郡县制</b>，官僚政治取代贵族政治，奠定大一统。","<b>汉</b>：中外朝、郡国并行→推恩令；<b>察举制</b>选官。"],"cat":"政治制度","sourceType":"textbook","sources":[{"book":"纲要上","lesson":1,"title":"中华文明的起源与早期国家"},{"book":"纲要上","lesson":2,"title":"诸侯纷争与变法运动"},{"book":"纲要上","lesson":3,"title":"秦统一多民族国家的建立"},{"book":"纲要上","lesson":4,"title":"西汉与东汉——统一多民族国家的巩固"}]},{"color":"gold","title":"专题一·中枢与选官演进","site":"西安","era":"隋唐·宋元·明清","points":["<b>隋唐</b>：<b>三省六部制</b>分割相权；<b>科举制</b>（隋创立、唐完善）打破门第。","<b>宋</b>：二府三司进一步分化相权，重文轻武；<b>元</b>：中书省 + <b>行省制</b>（省级行政区开端）。","<b>明清</b>：废丞相、设内阁 → <b>军机处</b>，君主专制达到顶峰。"],"cat":"政治制度","sourceType":"textbook","sources":[{"book":"纲要上","lesson":7,"title":"隋唐制度的变化与创新"},{"book":"纲要上","lesson":9,"title":"两宋的政治和军事"},{"book":"纲要上","lesson":12,"title":"从明朝建立到清军入关"},{"book":"纲要上","lesson":13,"title":"清朝前中期的鼎盛与危机"},{"book":"选必一","lesson":1,"title":"中国古代政治制度的形成与发展"},{"book":"选必一","lesson":5,"title":"中国古代官员的选拔与管理"}]},{"color":"gold","title":"专题一·地方治理与边疆","site":"京师","era":"元·明清","points":["<b>秦郡县制</b>→<b>汉郡国并行</b>→<b>唐节度使</b>（藩镇）→<b>宋收权</b>→<b>元行省制</b>。","<b>元宣政院</b>管辖西藏，西藏正式纳入中央行政管辖；<b>澎湖巡检司</b>管辖台湾。","<b>清</b>：设<b>台湾府</b>(1684)、驻藏大臣、伊犁将军，奠定现代中国版图基础。"],"cat":"政治制度","sourceType":"textbook","sources":[{"book":"纲要上","lesson":10,"title":"辽夏金元的统治"},{"book":"纲要上","lesson":13,"title":"清朝前中期的鼎盛与危机"},{"book":"选必一","lesson":1,"title":"中国古代政治制度的形成与发展"},{"book":"选必一","lesson":11,"title":"中国古代的民族关系与对外交往"}]},{"color":"blue","title":"专题二·小农经济与土地制度","site":"西安","era":"先秦·秦汉","points":["<b>先秦</b>：铁器牛耕，井田制瓦解，封建土地私有制确立。","<b>小农经济</b>：以家庭为单位、男耕女织、自给自足，是中国古代基本经济形态。","<b>重农抑商</b>：战国商鞅首倡，历代沿用。"],"cat":"经济生活","sourceType":"textbook","sources":[{"book":"纲要上","lesson":2,"title":"诸侯纷争与变法运动"},{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"选必二","lesson":1,"title":"从食物采集到食物生产"},{"book":"选必二","lesson":4,"title":"古代的生产工具与劳作"}]},{"color":"blue","title":"专题二·经济重心南移","site":"杭州","era":"唐·宋","points":["<b>原因</b>：北方战乱、人口南迁、南方自然条件优越、统治者重视。","<b>过程</b>：魏晋开始开发 → 唐中叶加速 → <b>南宋最终完成</b>（「苏湖熟，天下足」）。","<b>表现</b>：江南成为粮仓，海外贸易繁荣，<b>交子</b>（世界最早纸币）出现。"],"cat":"经济生活","sourceType":"textbook","sources":[{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"纲要上","lesson":14,"title":"明至清中叶的经济与文化"},{"book":"选必二","lesson":10,"title":"古代的村落、集镇和城市"}]},{"color":"blue","title":"专题二·商业与城市","site":"东京","era":"宋·明清","points":["<b>宋</b>：打破市坊界限、出现夜市，商品经济繁荣。","<b>明清</b>：工商业市镇兴起，<b>资本主义萌芽</b>出现（机户出资、机工出力）。","<b>闭关锁国</b>：仅留广州一口通商，阻碍海外市场开拓。"],"cat":"经济生活","sourceType":"textbook","sources":[{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"纲要上","lesson":14,"title":"明至清中叶的经济与文化"},{"book":"选必二","lesson":7,"title":"古代的商业贸易"},{"book":"选必二","lesson":10,"title":"古代的村落、集镇和城市"}]},{"color":"purple","title":"专题三·百家争鸣","site":"曲阜","era":"先秦","points":["<b>儒</b>：孔子「仁」「礼」，孟子「仁政」，荀子「法治」；","<b>道</b>：老子辩证、庄子逍遥；<b>墨</b>：兼爱非攻；<b>法</b>：韩非集权法治。","<b>意义</b>：中国历史上第一次思想解放潮流，奠定传统文化基础。"],"cat":"思想文化","sourceType":"textbook","sources":[{"book":"纲要上","lesson":2,"title":"诸侯纷争与变法运动"},{"book":"选必三","lesson":1,"title":"中华优秀传统文化的内涵和特点"}]},{"color":"purple","title":"专题三·儒学发展历程","site":"曲阜","era":"汉·宋·明清","points":["<b>汉</b>：董仲舒「罢黜百家，独尊儒术」，儒学成正统。","<b>宋</b>：<b>理学</b>（程朱）吸收佛道，「存天理灭人欲」。","<b>明清</b>：理学僵化；<b>李贽、黄宗羲、顾炎武、王夫之</b>早期启蒙思想。"],"cat":"思想文化","sourceType":"textbook","sources":[{"book":"纲要上","lesson":4,"title":"西汉与东汉——统一多民族国家的巩固"},{"book":"纲要上","lesson":8,"title":"三国至隋唐制度的文化"},{"book":"纲要上","lesson":14,"title":"明至清中叶的经济与文化"},{"book":"选必三","lesson":1,"title":"中华优秀传统文化的内涵和特点"}]},{"color":"purple","title":"专题三·古代科技","site":"西安","era":"秦汉·宋元","points":["<b>四大发明</b>：造纸（汉）、印刷（隋唐雕版/宋活字）、火药（唐末用于军事）、指南针（宋用于航海）。","<b>影响</b>：推动世界文明进程——火药摧毁骑士阶层、指南针开辟新航路、印刷术推动文艺复兴。","<b>天文历法</b>：张衡地动仪、祖冲之圆周率、《授时历》。"],"cat":"思想文化","sourceType":"textbook","sources":[{"book":"纲要上","lesson":8,"title":"三国至隋唐制度的文化"},{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"选必三","lesson":14,"title":"文化传承的多种载体及其发展"}]},{"color":"green","title":"专题四·民族交融","site":"洛阳","era":"魏晋·宋元","points":["<b>北魏孝文帝改革</b>：迁都洛阳、易服装/改汉姓/说汉话/通婚姻，推动民族交融。","<b>宋辽夏金</b>：政权并立，战争与议和并存（澶渊之盟、绍兴和议），民族交融加强。","<b>元</b>：形成新民族<b>回族</b>，统一多民族国家巩固。"],"cat":"民族关系","sourceType":"textbook","sources":[{"book":"纲要上","lesson":5,"title":"三国两晋南北朝的政权更迭与民族交融"},{"book":"纲要上","lesson":10,"title":"辽夏金元的统治"},{"book":"选必一","lesson":11,"title":"中国古代的民族关系与对外交往"}]},{"color":"cyan","title":"专题五·古代中外交流","site":"西安","era":"汉·唐·明","points":["<b>前2世纪</b>：张骞通西域，<b>丝绸之路</b>开通（长安→中亚→波斯→欧洲）。","<b>唐</b>：遣唐使、玄奘西行、鉴真东渡，中华文化圈形成。","<b>明</b>：郑和七下西洋（1405起），是世界航海史上的壮举。"],"cat":"中外交流","sourceType":"textbook","sources":[{"book":"纲要上","lesson":4,"title":"西汉与东汉——统一多民族国家的巩固"},{"book":"纲要上","lesson":9,"title":"两宋的政治和军事"},{"book":"纲要上","lesson":12,"title":"从明朝建立到清军入关"},{"book":"选必三","lesson":9,"title":"古代的商路、贸易与文化交流"}]},{"color":"red","title":"专题六·列强侵华","site":"南京","era":"晚清","points":["<b>1840—1842</b>鸦片战争《南京条约》→开始沦为半殖民地半封建社会。","<b>1894—1895</b>甲午战争《马关条约》→大大加深。","<b>1900—1901</b>八国联军《辛丑条约》→<b>完全沦为</b>半殖民地半封建社会。"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":15,"title":"两次鸦片战争"},{"book":"纲要上","lesson":16,"title":"国家出路的探索与列强侵略的加剧"},{"book":"纲要上","lesson":17,"title":"拯救民族危亡的斗争"}]},{"color":"red","title":"专题六·太平天国与义和团","site":"南京","era":"晚清","points":["<b>太平天国</b>(1851—1864)：洪秀全，《天朝田亩制度》《资政新篇》，农民战争最高峰但最终失败。","<b>义和团</b>：「扶清灭洋」，盲目排外，被中外反动势力联合镇压。","<b>教训</b>：农民阶级不能领导中国革命取得胜利。"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":16,"title":"国家出路的探索与列强侵略的加剧"},{"book":"纲要上","lesson":17,"title":"拯救民族危亡的斗争"}]},{"color":"cyan","title":"专题七·近代化探索","site":"上海","era":"洋务·维新·共和","points":["<b>器物</b>：洋务运动(1861—1895)「自强」「求富」，甲午战败标志破产。","<b>制度</b>：戊戌变法(1898)主张君主立宪；辛亥革命(1911)建立共和政体。","<b>思想</b>：新文化运动(1915)高举民主与科学，动摇封建思想统治地位。","<b>特点</b>：由表及里、由浅入深、步步深入。","【教材原文】<b>「中学为体，西学为用」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、洋务运动）</span>　<b>「法者天下之公器，变者天下之公理」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、戊戌维新运动）</span>"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":16,"title":"国家出路的探索与列强侵略的加剧"},{"book":"纲要上","lesson":18,"title":"辛亥革命"},{"book":"纲要上","lesson":19,"title":"北洋军阀统治时期的政治、经济与文化"}]},{"color":"cyan","title":"专题七·辛亥革命","site":"南京","era":"1911","points":["<b>意义</b>：推翻清王朝，结束中国两千多年的<b>封建君主专制制度</b>，建立资产阶级共和国。","<b>局限</b>：未改变中国半殖民地半封建社会性质，革命果实被袁世凯窃取。","<b>易错</b>：推翻的是封建<b>君主专制制度</b>，不是整个封建制度。","【教材原文】<b>「驱除鞑虏，恢复中华，创立民国，平均地权」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、资产阶级民主革命的兴起（）</span>"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":18,"title":"辛亥革命"}]},{"color":"cyan","title":"专题七·新民主主义革命","site":"上海","era":"1919—1949","points":["<b>1919五四运动</b>：无产阶级登上政治舞台，新民主主义革命开端。","<b>1921</b>中共成立；<b>1924—1927</b>国民革命；<b>1927—1937</b>土地革命。","<b>1937—1945</b>抗日战争——近代以来中国人民第一次反抗外敌侵略的完全胜利。","<b>1946—1949</b>解放战争，1949年新中国成立。","【教材原文】<b>「外争主权，内除国贼」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表42）</span>　<b>「誓死力争，还我青岛」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表42）</span>　<b>「打倒列强，除军阀」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、国共合作与国民革命（19）</span>　<b>「停止内战，一致抗日」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、局部抗战）</span>　<b>「工农兵学商，一起来救亡」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、全国抗战的开始）</span>"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":20,"title":"五四运动与中国共产党的诞生"},{"book":"纲要上","lesson":21,"title":"南京国民政府的统治和中国共产党开辟革命新道路"},{"book":"纲要上","lesson":24,"title":"人民解放战争"}]},{"color":"red","title":"专题七·抗日战争","site":"@109.49,36.60","era":"1931—1945","points":["<b>1931九一八</b>：局部抗战开始；<b>1937七七事变</b>：全面抗战开始。","<b>统一战线</b>：国共第二次合作，建立抗日民族统一战线。","<b>两个战场</b>：国民党正面战场 + 共产党敌后战场相互配合。","<b>1945</b>日本无条件投降，台湾光复。","【教材原文】<b>「停止内战，一致抗日」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、局部抗战）</span>　<b>「工农兵学商，一起来救亡」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、全国抗战的开始）</span>"],"cat":"近代变革","sourceType":"textbook","sources":[{"book":"纲要上","lesson":22,"title":"从局部抗战到全国抗战"},{"book":"纲要上","lesson":23,"title":"全民族浴血奋战与抗日战争的胜利"}]},{"color":"gold","title":"专题八·新中国政治与经济","site":"京师","era":"1949—","points":["<b>1949</b>新中国成立；<b>1953—1957</b>一五计划，工业化起步。","<b>1956</b>三大改造完成，社会主义制度基本建立。","<b>1978</b>十一届三中全会，改革开放，工作重心转到经济建设。","【教材原文】<b>「鼓足干劲，力争上游，多快好省地建设社会主义」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第26课 社会主义建设在探索）</span>　<b>「以阶级斗争为纲」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·二、“文化大革命”）</span>　<b>「一个中心，两个基本点」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、改革开放进程）</span>　<b>「四个现代化」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第26课 社会主义建设在探索）</span>"],"cat":"新中国","sourceType":"textbook","sources":[{"book":"纲要上","lesson":25,"title":"中华人民共和国成立和向社会主义过渡"},{"book":"纲要上","lesson":26,"title":"社会主义建设在探索中曲折发展"},{"book":"纲要上","lesson":27,"title":"中国特色社会主义道路的开辟与发展"}]},{"color":"gold","title":"专题八·祖国统一与外交","site":"京师","era":"改革开放后","points":["<b>一国两制</b>：邓小平提出，<b>1997香港</b>、<b>1999澳门</b>回归。","<b>和平共处五项原则</b>(1953)：成为处理国际关系的基本准则。","<b>1971</b>恢复联合国合法席位；<b>1972</b>尼克松访华，中美关系正常化。","【教材原文】<b>「打扫干净屋子再请客」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·三、开创独立自主的和平外交）</span>"],"cat":"新中国","sourceType":"textbook","sources":[{"book":"纲要上","lesson":27,"title":"中国特色社会主义道路的开辟与发展"},{"book":"纲要上","lesson":28,"title":"改革开放和社会主义现代化建设的巨大成就"},{"book":"纲要上","lesson":29,"title":"中国特色社会主义进入新时代"},{"book":"选必一","lesson":14,"title":"当代中国的外交"}]},{"color":"purple","title":"专题九·古代西方文明","site":"雅典","era":"古代","points":["<b>雅典民主</b>：伯里克利时代(前5世纪)达到黄金时代，是西方民主政治源头。","<b>罗马法</b>：《十二铜表法》→查士丁尼《罗马民法大全》，是欧洲大陆法系源头。","<b>局限</b>：雅典民主仅是<b>成年男性公民</b>的民主，奴隶、妇女、外邦人无权。","【教材原文】<b>「法律面前人人平等」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、古代世界的帝国）</span>"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":1,"title":"文明的产生与早期发展"},{"book":"纲要下","lesson":2,"title":"古代世界的帝国与文明的交流"}]},{"color":"purple","title":"专题九·中古世界","site":"君士坦丁堡","era":"中世纪","points":["<b>西欧封建</b>：封君封臣制、庄园经济；<b>基督教</b>占统治地位。","<b>拜占庭</b>：东罗马延续千年，<b>1453</b>被奥斯曼灭亡。","<b>阿拉伯帝国</b>：7世纪兴起，8世纪定都巴格达，成为东西方文化交流桥梁。"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":3,"title":"中古时期的欧洲"},{"book":"纲要下","lesson":4,"title":"中古时期的亚洲"},{"book":"纲要下","lesson":5,"title":"古代非洲与美洲"}]},{"color":"blue","title":"专题十·西方近代化","site":"佛罗伦萨","era":"14—18世纪","points":["<b>文艺复兴</b>(14—16C)：人文主义，肯定人性，发源地意大利。","<b>宗教改革</b>(1517马丁·路德)：因信称义，打破罗马教廷权威。","<b>启蒙运动</b>(17—18C)：理性主义，孟德斯鸠三权分立、卢梭人民主权，为资产阶级革命作思想准备。","【教材原文】<b>「教育要面向现代化，面向世界，面向未来」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·一、学校教育的发展）</span>"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":8,"title":"欧洲的思想解放运动"},{"book":"纲要下","lesson":9,"title":"资产阶级革命与资本主义制度的确立"}]},{"color":"blue","title":"专题十·新航路开辟","site":"里斯本","era":"15—16世纪","points":["<b>迪亚士</b>到好望角、<b>达·伽马</b>到印度、<b>哥伦布</b>发现美洲、<b>麦哲伦</b>环球航行。","<b>影响</b>：世界市场<b>雏形</b>出现；欧洲大西洋沿岸工商业繁荣；亚非拉开始沦为殖民地。","<b>对比</b>：中国郑和下西洋更早更大，但目的是宣扬国威、不计经济效益，未能持续。"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":6,"title":"全球航路的开辟"},{"book":"纲要下","lesson":7,"title":"全球联系的初步建立与世界格局的演变"}]},{"color":"blue","title":"专题十·工业革命与世界市场","site":"伦敦","era":"18—19世纪","points":["<b>第一次工业革命</b>(18世纪60年代)：蒸汽机，工厂制度，英国成为「世界工厂」，世界市场<b>基本形成</b>。","<b>第二次工业革命</b>(19世纪70年代)：电力、内燃机，垄断组织出现，世界市场<b>最终形成</b>。","<b>双重影响</b>：极大提高生产力，也加剧贫富分化与殖民扩张。"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":10,"title":"影响世界的工业革命"},{"book":"选必二","lesson":5,"title":"工业革命与工厂制度"},{"book":"选必二","lesson":8,"title":"世界市场与商业贸易"}]},{"color":"red","title":"专题十一·两次世界大战与冷战","site":"柏林","era":"20世纪","points":["<b>一战</b>(1914—1918)：帝国主义战争，战后形成凡尔赛—华盛顿体系。","<b>二战</b>(1939—1945)：世界反法西斯战争胜利，联合国成立。","<b>冷战</b>(1947—1991)：美苏两极对峙，1991苏联解体，多极化趋势加强。","【教材原文】<b>「从波罗的海的斯德丁（什切青）到亚得里亚海边的的里亚斯特，一幅横贯欧洲大陆的铁幕已经降落下来」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·一、冷战与两极格局）</span>"],"cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":14,"title":"第一次世界大战和战后国际秩序的演变"},{"book":"纲要下","lesson":17,"title":"第二次世界大战与战后国际秩序的形成"},{"book":"纲要下","lesson":18,"title":"冷战与国际格局的演变"}]},{"color":"yellow","title":"方法·选择题高频设问","site":"西安","era":"解题方法","points":["<b>原因/目的类</b>：区分「直接」「主要」「根本」——根本原因一般从<b>经济基础/生产力</b>找。","<b>影响/意义类</b>：注意时间限定（当时/后世）、主体限定（对谁）。","<b>本质/实质类</b>：透过现象看阶级属性或生产关系变革。"],"cat":"解题方法","sourceType":"method","sources":[]},{"color":"yellow","title":"方法·材料题答题模板","site":"西安","era":"解题方法","points":["<b>概括类</b>：逐句提炼、关键词化、分点作答，忌照抄原文。","<b>原因类</b>：政治/经济/思想/国际 多维度展开。","<b>评析类</b>：先表态 → 结合史实论证 → 得出结论，史论结合。"],"cat":"解题方法","sourceType":"method","sources":[]},{"color":"yellow","title":"方法·易错概念辨析","site":"西安","era":"解题方法","points":["<b>动静项</b>：「日益」「不断」通常需三个时间点支撑；两个时间点看趋势。","<b>程度词</b>：「开始」「完成」「彻底」要特别警惕，如经济重心南移<b>完成于南宋</b>。","<b>时间定位</b>：395分裂≠476灭亡；新航路开辟≠工业革命。"],"cat":"解题方法","sourceType":"method","sources":[]},{"color":"gold","title":"制度·西周分封与宗法","site":"洛阳","era":"先秦","cat":"政治制度","points":["<b>分封制</b>：授民授疆土给王族/功臣/先代贵族，形成「天子—诸侯—卿大夫—士」等级。","<b>宗法制</b>：核心是<b>嫡长子继承制</b>，维系贵族内部秩序。","<b>礼乐制</b>：规范等级秩序。三者互为表里，维系西周统治。","【教材原文】<b>「国之大事，在祀与戎」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、夏、商和西周）</span>　<b>「封建亲戚，以藩屏周」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表1）</span>　<b>「天子—诸侯—卿大夫—士」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表1）</span>　<b>「周天子——诸侯——卿大夫——士」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表2）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":1,"title":"中华文明的起源与早期国家"},{"book":"选必一","lesson":1,"title":"中国古代政治制度的形成与发展"}]},{"color":"gold","title":"制度·汉代中央集权","site":"西安","era":"秦汉","cat":"政治制度","points":["<b>政治</b>：中外朝制度削弱相权；<b>推恩令</b>解决王国问题。","<b>选官</b>：察举制（自下而上举荐，重德行才能）。","<b>监察</b>：刺史制度监察地方；<b>思想上</b>：独尊儒术。","【教材原文】<b>「天下共苦战斗不休」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·一、秦的统一）</span>　<b>「罢黜百家，独尊儒术」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必三·表8）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":4,"title":"西汉与东汉——统一多民族国家的巩固"},{"book":"选必一","lesson":1,"title":"中国古代政治制度的形成与发展"}]},{"color":"blue","title":"经济·古代农业耕作方式","site":"西安","era":"古代","cat":"经济生活","points":["<b>刀耕火种</b>→<b>石器锄耕</b>→<b>铁犁牛耕</b>（春秋战国出现，汉代普及）。","<b>生产工具</b>：耧车（汉）、曲辕犁（唐，标志传统步犁定型）、筒车（唐灌溉）。","<b>土地制度</b>：井田制→封建土地私有制→均田制（北魏至唐前期）→不抑兼并（宋）。","【教材原文】<b>「苏湖熟，天下足」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、经济的发展）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":2,"title":"诸侯纷争与变法运动"},{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"选必二","lesson":4,"title":"古代的生产工具与劳作"}]},{"color":"cyan","title":"交流·海上丝绸之路","site":"刘家港","era":"汉—明","cat":"中外交流","points":["<b>汉</b>：海上丝路从广东出发，到印度洋沿岸。","<b>唐宋</b>：海上贸易繁荣，设<b>市舶司</b>管理。","<b>明</b>：郑和下西洋达到顶峰；清<b>闭关锁国</b>仅留广州一口。","【教材原文】<b>「耀兵异域，示中国富强」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、海上交通与沿海形势）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":4,"title":"西汉与东汉——统一多民族国家的巩固"},{"book":"纲要上","lesson":12,"title":"从明朝建立到清军入关"},{"book":"选必三","lesson":9,"title":"古代的商路、贸易与文化交流"}]},{"color":"purple","title":"文化·文学艺术成就","site":"西安","era":"古代","cat":"思想文化","points":["<b>文学</b>：楚辞、汉赋、唐诗、宋词、元曲、明清小说，体现时代特征。","<b>书法</b>：王羲之「书圣」；<b>绘画</b>：顾恺之、吴道子、张择端《清明上河图》。","<b>戏曲</b>：元杂剧、京剧（清道光年间形成）。","【教材原文】<b>「路曼曼其修远兮，吾将上下而求索」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·二、博大精深：中华优秀传统文）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":8,"title":"三国至隋唐制度的文化"},{"book":"纲要上","lesson":11,"title":"辽宋夏金元的经济、社会与文化"},{"book":"纲要上","lesson":14,"title":"明至清中叶的经济与文化"}]},{"color":"red","title":"近代·列强侵华条约体系","site":"南京","era":"晚清","cat":"近代变革","points":["《南京条约》(1842)：割香港岛、赔款、开五口——<b>开始沦为</b>半殖民地半封建。","《马关条约》(1895)：割台湾、允许日本设厂——<b>大大加深</b>，反映资本输出。","《辛丑条约》(1901)：巨额赔款、使馆界——<b>完全沦为</b>半殖民地半封建。","【教材原文】<b>「瓜分一事，实为下策」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、义和团运动）</span>　<b>「三国干涉还辽」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·五、瓜分中国的狂潮）</span>　<b>「保中华不保大清」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、八国联军侵华）</span>　<b>「保大清不保中华」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、八国联军侵华）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":15,"title":"两次鸦片战争"},{"book":"纲要上","lesson":16,"title":"国家出路的探索与列强侵略的加剧"},{"book":"纲要上","lesson":17,"title":"拯救民族危亡的斗争"}]},{"color":"cyan","title":"近代·民族资本主义","site":"上海","era":"19世纪六七十年代—","cat":"近代变革","points":["<b>产生</b>：19世纪六七十年代（洋务运动诱导、外资刺激）。","<b>初步发展</b>：甲午战后（清政府放宽设厂限制）。","<b>短暂春天</b>：一战期间（欧洲列强暂时放松侵略）。","<b>特点</b>：先天不足、后天畸形，集中于轻工业和沿海。"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":19,"title":"北洋军阀统治时期的政治、经济与文化"},{"book":"纲要上","lesson":21,"title":"南京国民政府的统治和中国共产党开辟革命新道路"},{"book":"选必二","lesson":5,"title":"工业革命与工厂制度"}]},{"color":"green","title":"民族·统一多民族国家巩固","site":"京师","era":"明清","cat":"民族关系","points":["<b>清</b>：平定准噶尔、大小和卓叛乱，设伊犁将军管辖新疆。","<b>西藏</b>：册封达赖班禅、设驻藏大臣、金瓶掣签制度。","<b>台湾</b>：1684年设台湾府，1885年建省。","【教材原文】<b>「境内各民族一律平等，实行团结互助」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·第13课 当代中国的民族政策）</span>　<b>「对内蒙的基本方针，在目前是实行区域自治」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·第13课 当代中国的民族政策）</span>"],"sourceType":"textbook","sources":[{"book":"纲要上","lesson":13,"title":"清朝前中期的鼎盛与危机"},{"book":"选必一","lesson":11,"title":"中国古代的民族关系与对外交往"}]},{"color":"blue","title":"世界·资产阶级革命","site":"伦敦","era":"17—18世纪","cat":"世界史","points":["<b>英国</b>(1640—1688)：《权利法案》确立<b>君主立宪制</b>。","<b>美国</b>(1775—1783)：独立战争，《1787年宪法》确立<b>联邦共和制</b>、三权分立。","<b>法国</b>(1789)：大革命，《人权宣言》，最终确立共和制。","【教材原文】<b>「法律面前人人平等」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、古代世界的帝国）</span>"],"sourceType":"textbook","sources":[{"book":"纲要下","lesson":9,"title":"资产阶级革命与资本主义制度的确立"}]},{"color":"purple","title":"世界·马克思主义诞生","site":"伦敦","era":"19世纪","cat":"世界史","points":["<b>1848</b>《共产党宣言》发表，马克思主义诞生。","<b>1871</b>巴黎公社——无产阶级建立政权的第一次尝试。","<b>1917</b>俄国十月革命，世界上第一个社会主义国家诞生。","【教材原文】<b>「全世界无产者，联合起来」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·三、马克思主义的丰富和发展）</span>　<b>「社会主义可能首先在少数甚至单独一个资本主义国家内获得胜利」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·第15课 十月革命的胜利与苏）</span>　<b>「一切权力归苏维埃!」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、十月革命的胜利）</span>　<b>「十月革命一声炮响，为我们送来了马克思主义。」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、十月革命的胜利）</span>"],"sourceType":"textbook","sources":[{"book":"纲要下","lesson":11,"title":"马克思主义的诞生与传播"}]},{"color":"blue","title":"世界·两次工业革命对比","site":"伦敦","era":"18—20世纪","cat":"世界史","points":["<b>第一次</b>：蒸汽时代，英国领先，工厂制度，世界市场<b>基本形成</b>。","<b>第二次</b>：电气时代，美德领先，垄断组织，世界市场<b>最终形成</b>。","中国同期：第一次时沦为半殖民地；第二次时开展洋务运动，未能跟上。"],"sourceType":"textbook","sources":[{"book":"纲要下","lesson":10,"title":"影响世界的工业革命"},{"book":"选必二","lesson":5,"title":"工业革命与工厂制度"}]},{"color":"yellow","title":"方法·历史阶段特征概括","site":"西安","era":"解题方法","cat":"解题方法","points":["从<b>政治/经济/思想文化</b>三个维度概括时代特征。","注意<b>时空定位</b>：先确定朝代/时期，再套用阶段特征。","<b>答题模板</b>：政治上…；经济上…；思想文化上…；总体呈现…趋势。"],"sourceType":"method","sources":[]},{"color":"yellow","title":"教材引文·先秦与秦汉制度","site":"","era":"教材原文","cat":"教材引文","points":["<b>「国之大事，在祀与戎」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、夏、商和西周）</span>","<b>「天下共苦战斗不休」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·一、秦的统一）</span>","<b>「封建亲戚，以藩屏周」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表1）</span>","<b>「天子—诸侯—卿大夫—士」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表1）</span>","<b>「周天子——诸侯——卿大夫——士」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表2）</span>","<b>「废井田，开阡陌」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表5）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"二、夏、商和西周"},{"book":"纲要上","loc":"一、秦的统一"},{"book":"选必一","loc":"一、秦的统一"},{"book":"纲要上","loc":"表1"},{"book":"纲要上","loc":"表2"},{"book":"纲要上","loc":"表5"}]},{"color":"yellow","title":"教材引文·赋税与选官","site":"","era":"教材原文","cat":"教材引文","points":["<b>「唯以资产为宗，不以丁身为本」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、赋税制度）</span>","<b>「滋生人丁，永不加赋」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·一、中国古代的赋役制度）</span>","<b>「上品无寒门，下品无士族」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·一、中国古代的官员选拔）</span>","<b>「律为正文，例为附注」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·表12）</span>","<b>「罢黜百家，独尊儒术」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必三·表8）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"三、赋税制度"},{"book":"选必一","loc":"一、中国古代的赋役制度"},{"book":"选必一","loc":"一、中国古代的官员选拔"},{"book":"选必一","loc":"表12"},{"book":"纲要上","loc":"表8"},{"book":"选必三","loc":"表8"}]},{"color":"yellow","title":"教材引文·思想与德育","site":"","era":"教材原文","cat":"教材引文","points":["<b>「民为贵，社稷次之，君为轻」</b><span style=\"color:var(--dim);font-size:10px\">（选必一/选必三·表11）</span>","<b>「存天理，灭人欲」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必三·三、儒学的复兴）</span>","<b>「天行有常，不为尧存，不为桀亡」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·二、博大精深：中华优秀传统文）</span>","<b>「君子和而不同，小人同而不和」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·二、博大精深：中华优秀传统文）</span>","<b>「富贵不能淫，贫贱不移，威武不能屈」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·二、博大精深：中华优秀传统文）</span>","<b>「路曼曼其修远兮，吾将上下而求索」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·二、博大精深：中华优秀传统文）</span>","<b>「节用而爱人，使民以时」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·表11）</span>","<b>「施仁政于民，省刑罚，薄税敛」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·表11）</span>","<b>「三教合归儒」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、儒学、道教与佛教的发展）</span>"],"sourceType":"quote","sources":[{"book":"选必一","loc":"表11"},{"book":"选必三","loc":"表11"},{"book":"纲要上","loc":"三、儒学的复兴"},{"book":"选必三","loc":"三、儒学的复兴"},{"book":"选必三","loc":"二、博大精深：中华优秀传统文"},{"book":"纲要上","loc":"一、儒学、道教与佛教的发展"}]},{"color":"yellow","title":"教材引文·经济重心南移","site":"","era":"教材原文","cat":"教材引文","points":["<b>「苏湖熟，天下足」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、经济的发展）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"一、经济的发展"}]},{"color":"yellow","title":"教材引文·明清与对外","site":"","era":"教材原文","cat":"教材引文","points":["<b>「耀兵异域，示中国富强」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、海上交通与沿海形势）</span>","<b>「天下之大害」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、思想领域的变化）</span>","<b>「天下兴亡，匹夫有责」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、思想领域的变化）</span>","<b>「中学为体，西学为用」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、洋务运动）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"二、海上交通与沿海形势"},{"book":"纲要上","loc":"二、思想领域的变化"},{"book":"纲要上","loc":"二、洋务运动"}]},{"color":"yellow","title":"教材引文·近代救亡","site":"","era":"教材原文","cat":"教材引文","points":["<b>「有田同耕，有饭同吃，有衣同穿，有钱同使」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、太平天国运动）</span>","<b>「法者天下之公器，变者天下之公理」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、戊戌维新运动）</span>","<b>「瓜分一事，实为下策」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、义和团运动）</span>","<b>「三国干涉还辽」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·五、瓜分中国的狂潮）</span>","<b>「保中华不保大清」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、八国联军侵华）</span>","<b>「保大清不保中华」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、八国联军侵华）</span>","<b>「驱除鞑虏，恢复中华，创立民国，平均地权」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、资产阶级民主革命的兴起（）</span>","<b>「外争主权，内除国贼」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表42）</span>","<b>「誓死力争，还我青岛」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表42）</span>","<b>「打倒列强，除军阀」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、国共合作与国民革命（19）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"一、太平天国运动"},{"book":"纲要上","loc":"一、戊戌维新运动"},{"book":"纲要上","loc":"二、义和团运动"},{"book":"纲要上","loc":"五、瓜分中国的狂潮"},{"book":"纲要上","loc":"三、八国联军侵华"},{"book":"纲要上","loc":"一、资产阶级民主革命的兴起（"},{"book":"纲要上","loc":"表42"},{"book":"纲要上","loc":"三、国共合作与国民革命（19"}]},{"color":"yellow","title":"教材引文·抗战与新民主主义","site":"","era":"教材原文","cat":"教材引文","points":["<b>「停止内战，一致抗日」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、局部抗战）</span>","<b>「工农兵学商，一起来救亡」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、全国抗战的开始）</span>","<b>「嗜权下作，无可救药」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、争取和平民主的斗争）</span>","<b>「反饥饿反内战反迫害」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、两党战时政策）</span>","<b>「三个月亡华」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表49）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"一、局部抗战"},{"book":"纲要上","loc":"二、全国抗战的开始"},{"book":"纲要上","loc":"一、争取和平民主的斗争"},{"book":"纲要上","loc":"三、两党战时政策"},{"book":"纲要上","loc":"表49"}]},{"color":"yellow","title":"教材引文·新中国建设","site":"","era":"教材原文","cat":"教材引文","points":["<b>「我们的会议是一个全国人民大团结的会议。」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·一、中华人民共和国的成立）</span>","<b>「打扫干净屋子再请客」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·三、开创独立自主的和平外交）</span>","<b>「反官僚主义、反宗派主义和反主观主义」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第26课 社会主义建设在探索）</span>","<b>「鼓足干劲，力争上游，多快好省地建设社会主义」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第26课 社会主义建设在探索）</span>","<b>「四个现代化」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第26课 社会主义建设在探索）</span>","<b>「以阶级斗争为纲」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上/选必一·二、“文化大革命”）</span>","<b>「凡是毛主席做出的决策我们都必须拥护；凡是毛主席的指示我们都要始终不渝地遵循」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·第27课 中国特色社会主义道）</span>","<b>「一个中心，两个基本点」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·二、改革开放进程）</span>","<b>「和平和发展是当代世界的两大问题」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、国际影响力不断扩大）</span>","<b>「大国是关键、周边是首要、发展中国家是基础、多边是重要舞台」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·三、国际影响力不断扩大）</span>","<b>「一条线、一大片」</b><span style=\"color:var(--dim);font-size:10px\">（纲要上·表56）</span>"],"sourceType":"quote","sources":[{"book":"纲要上","loc":"一、中华人民共和国的成立"},{"book":"纲要上","loc":"三、开创独立自主的和平外交"},{"book":"选必一","loc":"三、开创独立自主的和平外交"},{"book":"纲要上","loc":"第26课 社会主义建设在探索"},{"book":"纲要上","loc":"二、“文化大革命”"},{"book":"选必一","loc":"二、“文化大革命”"},{"book":"纲要上","loc":"第27课 中国特色社会主义道"},{"book":"纲要上","loc":"二、改革开放进程"},{"book":"纲要上","loc":"三、国际影响力不断扩大"},{"book":"纲要上","loc":"表56"}]},{"color":"yellow","title":"教材引文·民族与法治","site":"","era":"教材原文","cat":"教材引文","points":["<b>「境内各民族一律平等，实行团结互助」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·第13课 当代中国的民族政策）</span>","<b>「对内蒙的基本方针，在目前是实行区域自治」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·第13课 当代中国的民族政策）</span>","<b>「依法治国，建设社会主义法治国家」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·一、新中国的法治建设进程）</span>","<b>「实行依法治国，建设社会主义法治国家」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·一、新中国的法治建设进程）</span>","<b>「人民行使国家政权的机关为各级人民代表大会和各级人民政府」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·三、中华人民共和国的政治制度）</span>","<b>「建立工人阶级领导的以工农联盟为基础的人民民主专政的国家」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·二、中国共产党在根据地和解放）</span>","<b>「社会不是以法律为基础的，那是法学家的幻想。相反，法律应该以社会为基础。」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·表10）</span>","<b>「五讲四美三热爱」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·二、社会主义精神文明建设）</span>","<b>「教育要面向现代化，面向世界，面向未来」</b><span style=\"color:var(--dim);font-size:10px\">（选必三·一、学校教育的发展）</span>","<b>「民族的区域自治」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·第13课 当代中国的民族政策）</span>","<b>「社会主义核心价值体系是社会主义意识形态的本质体现」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·二、社会主义精神文明建设）</span>","<b>「酌加擢用，优予官阶」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·一、晚清选官制度的变革）</span>","<b>「所有公务员均须依法律，经考试院考选、铨叙，方得任用」</b><span style=\"color:var(--dim);font-size:10px\">（选必一·二、民国时期的官员选拔制度）</span>"],"sourceType":"quote","sources":[{"book":"选必一","loc":"第13课 当代中国的民族政策"},{"book":"选必一","loc":"一、新中国的法治建设进程"},{"book":"选必一","loc":"三、中华人民共和国的政治制度"},{"book":"选必一","loc":"二、中国共产党在根据地和解放"},{"book":"选必一","loc":"表10"},{"book":"选必一","loc":"二、社会主义精神文明建设"},{"book":"选必三","loc":"一、学校教育的发展"},{"book":"选必一","loc":"一、晚清选官制度的变革"},{"book":"选必一","loc":"二、民国时期的官员选拔制度"}]},{"color":"yellow","title":"教材引文·世界史","site":"","era":"教材原文","cat":"教材引文","points":["<b>「法律面前人人平等」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、古代世界的帝国）</span>","<b>「不可接触者」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·表4）</span>","<b>「手持大棒口如蜜，走遍天涯不着急」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·一、拉丁美洲的民族独立运动）</span>","<b>「鼓励出口，减少进口」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·三、两次工业革命的影响）</span>","<b>「全世界无产者，联合起来」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·三、马克思主义的丰富和发展）</span>","<b>「社会主义可能首先在少数甚至单独一个资本主义国家内获得胜利」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·第15课 十月革命的胜利与苏）</span>","<b>「一切权力归苏维埃!」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、十月革命的胜利）</span>","<b>「十月革命一声炮响，为我们送来了马克思主义。」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·二、十月革命的胜利）</span>","<b>「从波罗的海的斯德丁（什切青）到亚得里亚海边的的里亚斯特，一幅横贯欧洲大陆的铁幕已经降落下来」</b><span style=\"color:var(--dim);font-size:10px\">（纲要下·一、冷战与两极格局）</span>"],"sourceType":"quote","sources":[{"book":"纲要下","loc":"二、古代世界的帝国"},{"book":"纲要下","loc":"表4"},{"book":"纲要下","loc":"一、拉丁美洲的民族独立运动"},{"book":"纲要下","loc":"三、两次工业革命的影响"},{"book":"纲要下","loc":"三、马克思主义的丰富和发展"},{"book":"纲要下","loc":"第15课 十月革命的胜利与苏"},{"book":"纲要下","loc":"二、十月革命的胜利"}]},{"color":"cyan","title":"选必二·食物生产与农业革命","site":"","era":"古代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":1,"title":"从食物采集到食物生产"}],"points":["<b>从采集到生产</b>：长期采集渔猎中掌握动植物生长规律，学会<b>选择、驯化</b>野生动植物，人类由食物采集者转变为食物生产者。","<b>三大起源区域</b>：西亚（小麦、大麦，绵羊、山羊、牛）；东亚（粟、水稻，猪、狗、鸡）；中南美洲（玉米、甘薯、马铃薯，羊驼）。","<b>农业革命意义</b>：生产力提高→<b>剩余产品</b>出现→私有制、阶级、国家产生。注意：原始农业只是文明到来的<b>前提</b>，不是进入文明社会的标志。"]},{"color":"cyan","title":"选必二·物种交流与食品安全","site":"","era":"古代—当代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":2,"title":"新航路开辟后的食物物种交流"},{"book":"选必二","lesson":3,"title":"现代食物的生产、储备与食品安全"}],"points":["<b>美洲物种外传</b>：玉米、甘薯、马铃薯、番茄、辣椒、可可等传入欧亚非；<b>其他地区传入美洲</b>：小麦、水稻、甘蔗与马、牛、羊、猪、鸡。","<b>对中国的影响</b>：明清引进耐旱高产的玉米、甘薯，扩大耕地、增加粮食供应、促进商品经济；但<b>过度垦荒</b>导致水土流失。","<b>食物现代化</b>：20世纪汽油、柴油拖拉机批量生产，农业机械化；中国<b>杂交水稻</b>制种技术突破，2014年“超级杂交水稻”百亩试验田创世界纪录。","<b>储备与安全</b>：低温、低氧储藏与冷链物流发展；21世纪储备自动化、智能化。2009年中国人大常委会通过<b>《食品安全法》</b>，以法律保障食品安全。"]},{"color":"cyan","title":"选必二·生产工具与劳作方式","site":"","era":"古代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":4,"title":"古代的生产工具与劳作"}],"points":["<b>工具演进</b>：石器→青铜（最早出现于西亚、北非）→铁器。铁犁牛耕提高农业生产效率，推动<b>精耕细作</b>与农耕区域扩大。","<b>中国灌溉工具</b>：东汉末期出现<b>翻车</b>，三国马钧革新后广泛使用；唐朝出现借助水力的<b>筒车</b>。","<b>手工业技术</b>：新石器时代晚期用坯车制坯；南朝用<b>匣钵</b>防污损；唐宋用<b>支钉</b>防止烧制时粘连。","<b>劳作方式</b>：集体劳作逐渐转向以一家一户为单位的个体农耕；生产工具进步推动生产关系变革。"]},{"color":"cyan","title":"选必二·工业革命与工厂制度","site":"伦敦","era":"近代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":5,"title":"工业革命与工厂制度"}],"points":["<b>工业革命</b>：由技术变革引起，从手工劳动转向机器生产、从手工工场过渡到<b>工厂制度</b>——既是技术革命，也是生产关系的社会革命。","<b>工厂制度影响</b>：生产组织与管理形式巨变，有利于科学管理、提高效率与经济效益。","<b>生活方式变化</b>：城市化加快，文化教育、休闲娱乐变化；也带来<b>贫富分化加剧</b>、工人居住条件恶劣等社会问题。","<b>中国关联</b>：洋务派创办江南机器制造总局、福州船政局，引进西方工厂制度与机器大生产；19世纪欧洲三大工人运动（法国里昂、英国宪章、德意志西里西亚）。"]},{"color":"cyan","title":"选必二·现代科技与信息革命","site":"","era":"现代—当代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":6,"title":"现代科技进步与人类社会发展"}],"points":["<b>第三次科技革命</b>：20世纪40年代末起，以<b>电子计算机、原子能、航天技术</b>为标志；二战后在计算机与人工智能引领下，航天、海洋、原子能、生物、新材料迅速发展。","<b>互联网</b>：1969年美国国防部连接几台计算机建立军用网络，逐步演化为互联网，<b>20世纪90年代实现商业化</b>，遍布全球。","<b>中国海洋技术</b>：1997年自主研发无缆水下深潜机器人；2020年<b>“奋斗者号”</b>载人潜水器创造深潜新纪录，达到世界领先水平。","<b>意义</b>：现代科技进步推动社会生产力飞跃，深刻改变劳作方式、生活方式与思维方式。"]},{"color":"cyan","title":"选必二·古代商业贸易与契约","site":"西安","era":"古代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":7,"title":"古代的商业贸易"}],"points":["<b>中国商业起源</b>：商周实行<b>“工商食官”</b>，政府垄断经营；春秋战国生产力提高、私营手工业出现、王室衰微，官府垄断局面被打破。","<b>世界商业</b>：古埃及金字塔壁画已有市场交换场景，外贸由国家控制；公元前4世纪古希腊货币兑换、保管、汇兑兴起，出现<b>汇票雏形</b>。","<b>货币与信贷</b>：古埃及公元前16—前11世纪出现较完备借贷合约，需证人、担保并受法律保护。","<b>契约</b>：中国商周已出现，汉朝以后买卖、租佃、借贷及收养、雇佣、立嗣多须订立；古埃及约公元前3000年、两河流域约公元前2600年已广泛使用。"]},{"color":"cyan","title":"选必二·世界市场与贸易中心转移","site":"伦敦","era":"近代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":8,"title":"世界市场与商业贸易"}],"points":["<b>15世纪前</b>：世界各地相对孤立，亚欧非通过意大利、穆斯林中间商进行<b>转口贸易</b>。","<b>贸易中心转移</b>：新航路开辟后从<b>地中海沿岸转到大西洋沿岸</b>——威尼斯、热那亚地位下降，里斯本、安特卫普、阿姆斯特丹、伦敦先后成为中心。","<b>殖民扩张</b>：工业革命后倾销工业品、掠夺原料；第二次工业革命后增加<b>资本输出</b>，控制落后国家经济命脉，掀起瓜分世界狂潮。","<b>最终形成</b>：<b>20世纪初</b>世界基本瓜分完毕，亚非拉绝大多数国家和地区被迫加入资本主义世界经济体系，资本主义世界市场最终形成。"]},{"color":"cyan","title":"选必二·20世纪经济与中国道路","site":"","era":"现代—当代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":9,"title":"20世纪以来人类的经济与生活"}],"points":["<b>危机与调整</b>：1929年经济大危机表现为银行倒闭、企业破产、生产锐减、失业激增；苏俄1921年<b>新经济政策</b>利用商品货币关系恢复经济，1928年后逐步取消。","<b>中国道路</b>：1978年<b>十一届三中全会</b>实现伟大转折，通过改革开放建立<b>社会主义市场经济体制</b>；加入世界贸易组织标志着对外开放进入新阶段。","<b>全球化挑战</b>：贫富分化加剧，经济危机波及更广（1997亚洲金融危机、2008国际金融危机），发达国家贸易保护主义抬头。","<b>中国方案</b>：坚持对外开放，推动<b>“一带一路”</b>国际合作，实现政策沟通、设施联通、贸易畅通、资金融通、民心相通。"]},{"color":"cyan","title":"选必二·城市化与居住变迁","site":"上海","era":"古代—当代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":10,"title":"古代的村落、集镇和城市"},{"book":"选必二","lesson":11,"title":"近代以来的城市化进程"}],"points":["<b>村落→集镇→城市</b>：原始村落最早出现于两河流域；中国黄河、长江、辽河流域有大量原始村落遗址。<b>周朝</b>营建城市形成制度，城邑分天子王城、诸侯都邑、卿大夫采邑三等。","<b>民居差异</b>：中国民居遵循等级观念与长幼有序，普遍采用<b>木构抬梁结构</b>；古罗马以混凝土、拱券和希腊柱式为主要特征。","<b>城市化</b>：1851年<b>英国</b>成为首个城市人口超过总人口50%的国家；中国近代通商口岸发展起工商业城市，吸引乡村人口进城。","<b>问题与改善</b>：19世纪中后期电梯发明改善居住；城市基础设施（自来水、电灯、地铁）完善；同时存在贫富差距、环境污染等城市化问题。"]},{"color":"cyan","title":"选必二·交通变迁与疾病医学","site":"刘家港","era":"古代—当代","cat":"选必二","sourceType":"textbook","sources":[{"book":"选必二","lesson":12,"title":"水陆交通的变迁"},{"book":"选必二","lesson":13,"title":"现代交通运输的新变化"},{"book":"选必二","lesson":14,"title":"历史上的疾病与医学成就"},{"book":"选必二","lesson":15,"title":"现代医疗卫生体系与社会生活"}],"points":["<b>古代交通</b>：秦朝<b>“车同轨”</b>与道路建设加强中央集权、促进经济往来；1405—1433年<b>郑和七下西洋</b>；新航路开辟建立全球海上航线。","<b>近代交通</b>：19世纪60年代中期中国蒸汽轮船<b>“黄鹄号”</b>试航成功；1897年创办<b>大清邮政官局</b>，为近代国家邮政开端。","<b>现代交通</b>：1964年日本<b>东海道新干线</b>为世界首条商业运营高铁；2008年<b>京津城际</b>通车，2020年底中国高铁运营里程稳居世界第一。","<b>疫病与医学</b>：14世纪欧洲鼠疫（黑死病）致人口死亡过半；战国至西汉《黄帝内经》奠定中医理论基础；屠呦呦团队受葛洪《肘后备急方》启发提取青蒿素。","<b>医疗卫生体系</b>：包括基本医疗卫生、医疗服务、药品供应与医疗保障四大体系；新中国开展<b>爱国卫生运动</b>，人民健康水平显著提高。"]},{"color":"purple","title":"中外对照·远古至秦汉","site":"西安","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"10 组同年对照"}],"points":["<b>约200万年前</b>　中国：云南元谋人（距今170万年） 旧石器时代-打制石器　‖　世界：直立人出现","<b>约70-1万年前</b>　中国：北京人（距今70-20万年） 山顶洞人（距今3万年左右）　‖　世界：20万年前：智人出现 12万到3万年前：尼安德特人在西亚和欧洲活动","<b>约1万年前</b>　中国：新石器时代-磨制石器　‖　世界：原始农业产生","<b>约前8000- 5000年前</b>　中国：兴隆洼遗址——华夏第一村 黄河中游：仰韶文化（彩绘陶器、种植粟） 长江下游：河姆渡文化（水稻、养蚕缫丝） 黄河下游：大汶口文化（定居、私有）　‖　世界：约9000年前：西亚：麦、豆、羊； 约6000年前，美洲：骆马、玉米、甘薯；","<b>约公元前2500-2100</b>　中国：禅让制、三皇五帝（国家形态基本具备）　‖　世界：玛雅文明、希腊克里特和迈锡尼文明","<b>夏（BC2070）</b>　中国：王位世袭开始；《夏小正》、二里头文化； （奴隶制国家，中央机构基本具备） 先秦　‖　世界：公元前2000年左右爱琴文明起源； 公元前20世纪，哈拉帕文化“印章文字”","<b>商 （BC1600-1046）</b>　中国：五谷齐备；青铜时代；干支纪年；契约出现；原始瓷器；成熟文字——甲骨文产生；神权和王权结合；　‖　世界：BC16，古埃及出现借贷合约 BC12——8世纪希腊荷马时代 BC15世纪雅利安人入侵，印度进入吠陀时代，种姓制度逐步形成","<b>BC8世纪</b>　中国：春秋五霸 铁农具和牛耕出现；货币信贷出现 私田兴起（BC594初税亩） 管仲改革（BC7世纪中期）《诗经》 工商食官局面被打破，私营手工业兴起 孔子（仁、礼）、老子（无为而治）；  春秋BC770-BC476　‖　世界：希腊城邦出现，海外殖民兴起；亚述帝国建立；小亚细亚出现金属铸币；","<b>战国 （BC476—BC221）</b>　中国：BC403三家分晋，争霸战争转向兼并战争 战国七雄：秦韩赵魏楚燕齐 BC356商鞅变法，封建土地所有制以法律形式确立，首倡“重农抑商”。 BC256，秦灭周王室；孟子（仁政）、荀子（隆礼重法）、墨子、韩非子　‖　世界：BC462伯利克里改革；“古典时代”希腊圣贤：苏格拉底、柏拉图、亚里士多德 BC450年《十二铜表法》 公元前4世纪后期亚历山大帝国灭亡波斯和雅典 BC290埃及亚历山大城缪斯宫（博物馆）","<b>秦（BC221-BC207）</b>　中国：以三公九卿制和郡县制为核心的专制主义中央集权制度建立；巩固统一的经济文化措施；秦末农民起义（BC209）　‖　世界：从亚历山大远征到罗马最终征服埃及之间的大约300年被称为“希腊化时代”"],"items":[{"y":null,"t":"约200万年前","cn":"云南元谋人（距今170万年） 旧石器时代-打制石器","world":"直立人出现"},{"y":null,"t":"约70-1万年前","cn":"北京人（距今70-20万年） 山顶洞人（距今3万年左右）","world":"20万年前：智人出现 12万到3万年前：尼安德特人在西亚和欧洲活动"},{"y":null,"t":"约1万年前","cn":"新石器时代-磨制石器","world":"原始农业产生"},{"y":-8000,"t":"约前8000- 5000年前","cn":"兴隆洼遗址——华夏第一村 黄河中游：仰韶文化（彩绘陶器、种植粟） 长江下游：河姆渡文化（水稻、养蚕缫丝） 黄河下游：大汶口文化（定居、私有）","world":"约9000年前：西亚：麦、豆、羊； 约6000年前，美洲：骆马、玉米、甘薯；"},{"y":-2500,"t":"约公元前2500-2100","cn":"禅让制、三皇五帝（国家形态基本具备）","world":"玛雅文明、希腊克里特和迈锡尼文明"},{"y":-2070,"t":"夏（BC2070）","cn":"王位世袭开始；《夏小正》、二里头文化； （奴隶制国家，中央机构基本具备） 先秦","world":"公元前2000年左右爱琴文明起源； 公元前20世纪，哈拉帕文化“印章文字”"},{"y":-1600,"t":"商 （BC1600-1046）","cn":"五谷齐备；青铜时代；干支纪年；契约出现；原始瓷器；成熟文字——甲骨文产生；神权和王权结合；","world":"BC16，古埃及出现借贷合约 BC12——8世纪希腊荷马时代 BC15世纪雅利安人入侵，印度进入吠陀时代，种姓制度逐步形成"},{"y":750,"t":"BC8世纪","cn":"春秋五霸 铁农具和牛耕出现；货币信贷出现 私田兴起（BC594初税亩） 管仲改革（BC7世纪中期）《诗经》 工商食官局面被打破，私营手工业兴起 孔子（仁、礼）、老子（无为而治）；  春秋BC770-BC476","world":"希腊城邦出现，海外殖民兴起；亚述帝国建立；小亚细亚出现金属铸币；"},{"y":-476,"t":"战国 （BC476—BC221）","cn":"BC403三家分晋，争霸战争转向兼并战争 战国七雄：秦韩赵魏楚燕齐 BC356商鞅变法，封建土地所有制以法律形式确立，首倡“重农抑商”。 BC256，秦灭周王室；孟子（仁政）、荀子（隆礼重法）、墨子、韩非子","world":"BC462伯利克里改革；“古典时代”希腊圣贤：苏格拉底、柏拉图、亚里士多德 BC450年《十二铜表法》 公元前4世纪后期亚历山大帝国灭亡波斯和雅典 BC290埃及亚历山大城缪斯宫（博物馆）"},{"y":-221,"t":"秦（BC221-BC207）","cn":"以三公九卿制和郡县制为核心的专制主义中央集权制度建立；巩固统一的经济文化措施；秦末农民起义（BC209）","world":"从亚历山大远征到罗马最终征服埃及之间的大约300年被称为“希腊化时代”"}]},{"color":"purple","title":"中外对照·魏晋至明中期","site":"洛阳","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"10 组同年对照"}],"points":["<b>东汉 （25-220）</b>　中国：一牛挽犁；《氾胜之书》；田庄经济；党锢之祸；宦官外戚交替干政； 蔡伦改进造纸术；张仲景《伤寒杂病论》 184年，张角创立“太平道”，发动黄巾大起义，动摇东汉王朝的统治基础 汉　‖　世界：图拉真在位时(98年-117年),罗马帝国达到疆域达到最大","<b>西晋 （266-316）</b>　中国：西晋灭吴，完成统一；国子监设立　‖　世界：4世纪初，笈多帝国在恒河中游兴起；印度教兴起","<b>东晋 （317-420）</b>　中国：淝水之战；草市兴起；侨置州县，黄白籍和土断； 王羲之《兰亭序》顾恺之《洛神赋图》　‖　世界：4世纪，阿克苏姆王国（今非洲埃塞俄比亚地区）进入鼎盛 380年基督教被正式定为罗马国教","<b>南北朝 （420-589）</b>　中国：北朝：北东西魏北齐周 439年，鲜卑族建立的北魏统一了北方 北魏孝文帝改革：均田制、封建化 贾思勰《齐民要术》灌钢法；祖冲之　‖　世界：395年罗马帝国分裂","<b>476</b>　中国：南朝：宋-齐-梁-陈；豪门政治；侯景之乱加速士族衰败；草市尉（南齐）　‖　世界：476西罗马帝国灭亡，西欧进入中世纪 530《民法大全》颁布，罗马法体系完成","<b>唐 （618-907）</b>　中国：贞观之治、开元盛世、安史之乱、藩镇割据、《唐律疏议》、长庆会盟、羁縻州 曲辕犁；筒车；从租庸调到两税法 市坊制度；柜房和飞钱；出现独立于政治中心的商业中心；唐三彩和南青北白；釉下彩绘；波斯织法；火药；文人画； 科举制；学塾、村学和蒙学成为基层社会教育主要形式；三教合一；唐诗、楷书；　‖　世界：7世纪初，穆罕默德创立伊斯兰教 646年日本进行大化改新 7世纪末，新罗初步统一了朝鲜半岛 8世纪前期，查理马特改革-采邑制 756年，矮子丕平献土，教皇国建立 8世纪中期，阿拉伯人建立帝国 800年，查理曼帝国建立 843年，《凡尔登条约》帝国一分为三，逐渐形成法兰西、德意志和意大利 8-15世纪（西非）加纳、马里、桑海等国先后兴起","<b>五代十国（907-979）</b>　中国：五代：梁唐晋汉周　‖　世界：9-13世纪，西欧庄园经济兴盛 10世纪前后，西欧城市兴起 10世纪初，新罗人王建建立高丽王朝 1054年基督教分裂为天主教和东正教 10-15世纪，东非沿海地区产生一系列国家（桑吉巴尔、蒙巴萨、摩加迪沙等） 11世纪末，班图人建立津巴布韦国家 （14-15世纪进入鼎盛时期）","<b>南宋（1127——1279）</b>　中国：靖康之变；绍兴和议； 海外贸易成为政府重要税收来源 理学：朱熹（格物致知）； 心学：陆九渊（心即是理） 1206年铁木真统一蒙古各部落　‖　世界：1192年，源赖朝建立镰仓幕府 1206年，印度建立德里苏丹国，伊斯兰教成为国教 1215年英国《大宪章》颁布 1265年，英国议会萌芽","<b>元（1271-1368）</b>　中国：1279年忽必烈灭亡南宋，完成统一 行省制度实行（中书省取代三省地位） 诸色户计；黄道婆引进棉纺织技术； 王祯《农书》；郭守敬《授时历》、简仪 元曲：关汉卿《窦娥冤》；青花瓷 马可波罗来到中国　‖　世界：1307-1321但丁创作《神曲》 1336日本进入室町幕府时代","<b>1374年</b>　中国：明太祖废丞相（1380），明成祖设内阁； 里甲制度；鱼鳞图册 1394年禁绝海外贸易，实行“海禁”； 1405——1433，郑和七下西洋 高产作物引入；农产品商品化提高； 苏州和杭州是著名的丝织业中心； 民营手工业超过官营；风力水车； 江南部分地区手工工场发展迅速； 心学：王阳明（知行合一、十家牌法）；新思想：李贽 明朝(1368-1644)　‖　世界：人文主义之父彼特拉克去世"],"items":[{"y":null,"t":"东汉 （25-220）","cn":"一牛挽犁；《氾胜之书》；田庄经济；党锢之祸；宦官外戚交替干政； 蔡伦改进造纸术；张仲景《伤寒杂病论》 184年，张角创立“太平道”，发动黄巾大起义，动摇东汉王朝的统治基础 汉","world":"图拉真在位时(98年-117年),罗马帝国达到疆域达到最大"},{"y":null,"t":"西晋 （266-316）","cn":"西晋灭吴，完成统一；国子监设立","world":"4世纪初，笈多帝国在恒河中游兴起；印度教兴起"},{"y":null,"t":"东晋 （317-420）","cn":"淝水之战；草市兴起；侨置州县，黄白籍和土断； 王羲之《兰亭序》顾恺之《洛神赋图》","world":"4世纪，阿克苏姆王国（今非洲埃塞俄比亚地区）进入鼎盛 380年基督教被正式定为罗马国教"},{"y":null,"t":"南北朝 （420-589）","cn":"北朝：北东西魏北齐周 439年，鲜卑族建立的北魏统一了北方 北魏孝文帝改革：均田制、封建化 贾思勰《齐民要术》灌钢法；祖冲之","world":"395年罗马帝国分裂"},{"y":null,"t":"","cn":"南朝：宋-齐-梁-陈；豪门政治；侯景之乱加速士族衰败；草市尉（南齐）","world":"476西罗马帝国灭亡，西欧进入中世纪 530《民法大全》颁布，罗马法体系完成"},{"y":null,"t":"唐 （618-907）","cn":"贞观之治、开元盛世、安史之乱、藩镇割据、《唐律疏议》、长庆会盟、羁縻州 曲辕犁；筒车；从租庸调到两税法 市坊制度；柜房和飞钱；出现独立于政治中心的商业中心；唐三彩和南青北白；釉下彩绘；波斯织法；火药；文人画； 科举制；学塾、村学和蒙学成为基层社会教育主要形式；三教合一；唐诗、楷书；","world":"7世纪初，穆罕默德创立伊斯兰教 646年日本进行大化改新 7世纪末，新罗初步统一了朝鲜半岛 8世纪前期，查理马特改革-采邑制 756年，矮子丕平献土，教皇国建立 8世纪中期，阿拉伯人建立帝国 800年，查理曼帝国建立 843年，《凡尔登条约》帝国一分为三，逐渐形成法兰西、德意志和意大利 8-15世纪（西非）加纳、马里、桑海等国先后兴起"},{"y":null,"t":"五代十国（907-979）","cn":"五代：梁唐晋汉周","world":"9-13世纪，西欧庄园经济兴盛 10世纪前后，西欧城市兴起 10世纪初，新罗人王建建立高丽王朝 1054年基督教分裂为天主教和东正教 10-15世纪，东非沿海地区产生一系列国家（桑吉巴尔、蒙巴萨、摩加迪沙等） 11世纪末，班图人建立津巴布韦国家 （14-15世纪进入鼎盛时期）"},{"y":1127,"t":"南宋（1127——1279）","cn":"靖康之变；绍兴和议； 海外贸易成为政府重要税收来源 理学：朱熹（格物致知）； 心学：陆九渊（心即是理） 1206年铁木真统一蒙古各部落","world":"1192年，源赖朝建立镰仓幕府 1206年，印度建立德里苏丹国，伊斯兰教成为国教 1215年英国《大宪章》颁布 1265年，英国议会萌芽"},{"y":1271,"t":"元（1271-1368）","cn":"1279年忽必烈灭亡南宋，完成统一 行省制度实行（中书省取代三省地位） 诸色户计；黄道婆引进棉纺织技术； 王祯《农书》；郭守敬《授时历》、简仪 元曲：关汉卿《窦娥冤》；青花瓷 马可波罗来到中国","world":"1307-1321但丁创作《神曲》 1336日本进入室町幕府时代"},{"y":1374,"t":"1374年","cn":"明太祖废丞相（1380），明成祖设内阁； 里甲制度；鱼鳞图册 1394年禁绝海外贸易，实行“海禁”； 1405——1433，郑和七下西洋 高产作物引入；农产品商品化提高； 苏州和杭州是著名的丝织业中心； 民营手工业超过官营；风力水车； 江南部分地区手工工场发展迅速； 心学：王阳明（知行合一、十家牌法）；新思想：李贽 明朝(1368-1644)","world":"人文主义之父彼特拉克去世"}]},{"color":"purple","title":"中外对照·明中后期至清前期","site":"北京","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"16 组同年对照"}],"points":["<b>16世纪中期</b>　中国：葡萄牙侵占澳门（1553） 隆庆开关(1567) 白银大量流入中国，一个围绕白银输入中国的贸易网络逐步形成。 蒙古鞑靼首领俺答汗接受明朝册封（1571年） 张居正改革（一条鞭法） 李时珍《本草纲目》（1596年出版） 明朝(1368-1644)　‖　世界：威尼斯和热那亚出现银行；安特卫普建立了商品交易所；各国的东、西印度公司建立，16—19世纪的殖民贸易给亚非拉带来沉重灾难；","<b>1624</b>　中国：荷兰侵占台湾　‖　世界：英国颁布《垄断法规》现代专利法出现","<b>资产阶级革命时代</b>　中国：顾炎武《天下郡国利病书》（创作） 徐光启《农政全书》（出版）  1639-1640　‖　世界：英国资产阶级革命","<b>1644</b>　中国：清军入关，李自成入京，明朝灭亡； 清朝前期(1644-1840) 1644　‖　世界：马斯顿荒原战役英国议会军获胜","<b>1648</b>　中国：1648　‖　世界：《威斯特伐利亚和约》，宗教改革结束","<b>1651</b>　中国：1651　‖　世界：英国的《航海条例》挑战荷兰霸主地位 霍布斯出版《利维坦》主张天赋人权","<b>1687</b>　中国：1687　‖　世界：牛顿发表《自然哲学的数学原理》","<b>1688</b>　中国：1688　‖　世界：英国光荣革命；圈地运动进一步发展","<b>1689</b>　中国：中俄签订《尼布楚条约》  1689　‖　世界：英国颁布《权利法案》，君主立宪制奠基 洛克发表《政府论》","<b>1712</b>　中国：康熙：“滋生人丁永不加赋”（1712） 雍正：摊丁入亩普遍推行（1723）  1701　‖　世界：英国《王位继承法》颁布","<b>1721</b>　中国：1721　‖　世界：沃波尔就任英国首相，开创责任内阁制，君主立宪制基本建立","<b>1735</b>　中国：乾隆登基（1735）  1734　‖　世界：被誉为“欧洲良心”的伏尔泰发表《哲学通信》抨击专制，赞扬英国君主立宪，","<b>1748</b>　中国：1748　‖　世界：孟德斯鸠发表《论法的精神》","<b>1755</b>　中国：1755　‖　世界：卢梭《论人类不平等的起源和基础》","<b>1762</b>　中国：清朝在新疆设立伊犁将军，总领军政事务  1762　‖　世界：卢梭《社会契约论》","<b>1772</b>　中国：康乾盛世走向没落；乾隆时期停止户籍编审（1772）；乡里制和保甲制合一 兴起自晋唐，明末以来臻于极盛的徽商（茶盐、文房四宝贸易起家）群体在乾隆时期开始走向衰落 马嘎尔尼使团来华（1793） 资本性借贷；粉彩瓷和珐琅彩； 明清小说： 长篇小说《三国演义》《西游记》《水浒传》《红楼梦》 短篇小说：《聊斋志异》 谴责小说：《官场现形记》《二十年目睹之怪现状》《老残游记》《孽海花》  1763　‖　世界：英法战争结束，英国获胜成为殖民霸主"],"items":[{"y":1550,"t":"16世纪中期","cn":"葡萄牙侵占澳门（1553） 隆庆开关(1567) 白银大量流入中国，一个围绕白银输入中国的贸易网络逐步形成。 蒙古鞑靼首领俺答汗接受明朝册封（1571年） 张居正改革（一条鞭法） 李时珍《本草纲目》（1596年出版） 明朝(1368-1644)","world":"威尼斯和热那亚出现银行；安特卫普建立了商品交易所；各国的东、西印度公司建立，16—19世纪的殖民贸易给亚非拉带来沉重灾难；"},{"y":1624,"t":"1624","cn":"荷兰侵占台湾","world":"英国颁布《垄断法规》现代专利法出现"},{"y":null,"t":"资产阶级革命时代","cn":"顾炎武《天下郡国利病书》（创作） 徐光启《农政全书》（出版）  1639-1640","world":"英国资产阶级革命"},{"y":null,"t":"","cn":"清军入关，李自成入京，明朝灭亡； 清朝前期(1644-1840) 1644","world":"马斯顿荒原战役英国议会军获胜"},{"y":null,"t":"","cn":"1648","world":"《威斯特伐利亚和约》，宗教改革结束"},{"y":null,"t":"","cn":"1651","world":"英国的《航海条例》挑战荷兰霸主地位 霍布斯出版《利维坦》主张天赋人权"},{"y":null,"t":"","cn":"1687","world":"牛顿发表《自然哲学的数学原理》"},{"y":null,"t":"","cn":"1688","world":"英国光荣革命；圈地运动进一步发展"},{"y":null,"t":"","cn":"中俄签订《尼布楚条约》  1689","world":"英国颁布《权利法案》，君主立宪制奠基 洛克发表《政府论》"},{"y":null,"t":"","cn":"康熙：“滋生人丁永不加赋”（1712） 雍正：摊丁入亩普遍推行（1723）  1701","world":"英国《王位继承法》颁布"},{"y":null,"t":"","cn":"1721","world":"沃波尔就任英国首相，开创责任内阁制，君主立宪制基本建立"},{"y":null,"t":"","cn":"乾隆登基（1735）  1734","world":"被誉为“欧洲良心”的伏尔泰发表《哲学通信》抨击专制，赞扬英国君主立宪，"},{"y":null,"t":"","cn":"1748","world":"孟德斯鸠发表《论法的精神》"},{"y":null,"t":"","cn":"1755","world":"卢梭《论人类不平等的起源和基础》"},{"y":null,"t":"","cn":"清朝在新疆设立伊犁将军，总领军政事务  1762","world":"卢梭《社会契约论》"},{"y":null,"t":"","cn":"康乾盛世走向没落；乾隆时期停止户籍编审（1772）；乡里制和保甲制合一 兴起自晋唐，明末以来臻于极盛的徽商（茶盐、文房四宝贸易起家）群体在乾隆时期开始走向衰落 马嘎尔尼使团来华（1793） 资本性借贷；粉彩瓷和珐琅彩； 明清小说： 长篇小说《三国演义》《西游记》《水浒传》《红楼梦》 短篇小说：《聊斋志异》 谴责小说：《官场现形记》《二十年目睹之怪现状》《老残游记》《孽海花》  1763","world":"英法战争结束，英国获胜成为殖民霸主"}]},{"color":"purple","title":"中外对照·工业革命兴起","site":"伦敦","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"14 组同年对照"}],"points":["<b>工业革命时代</b>　中国：1765　‖　世界：珍妮纺纱机发明，揭开工业革命序幕","<b>1775</b>　中国：1775　‖　世界：来克星顿枪声—美国独立战争爆发","<b>1776</b>　中国：1776　‖　世界：《独立宣言》发表，标志美国建国 亚当斯密发表《国富论》","<b>1783</b>　中国：1783　‖　世界：英国承认美国独立","<b>1785</b>　中国：1785　‖　世界：瓦特改良蒸汽机投入工业生产","<b>1787</b>　中国：1787　‖　世界：美国制定联邦宪法，确立中央集权、三权分立、有限政府原则 康德的《纯粹理性批判》再版","<b>1789</b>　中国：1789　‖　世界：美国联邦制；法国大革命；《人权宣言》","<b>1792</b>　中国：1792　‖　世界：法兰西第一共和国成立","<b>1794</b>　中国：1794　‖　世界：新古典主义画家大卫创作《马拉之死》","<b>1799</b>　中国：1799　‖　世界：拿破仑建立军事独裁统治","<b>1804</b>　中国：1804　‖　世界：法兰西第一帝国建立，拿破仑颁布《民法典》；贝多芬创作《英雄》交响曲 法属海地独立，建立拉丁美洲第一个独立的国家","<b>1807</b>　中国：1807　‖　世界：美国富尔顿制成汽船 19世纪初拉马克提出早期进化论","<b>1814</b>　中国：1814　‖　世界：英国史蒂芬孙发明火车； 拿破仑下台，波旁王朝复辟","<b>1815</b>　中国：1815　‖　世界：维也纳体系建立"],"items":[{"y":null,"t":"工业革命时代","cn":"1765","world":"珍妮纺纱机发明，揭开工业革命序幕"},{"y":null,"t":"","cn":"1775","world":"来克星顿枪声—美国独立战争爆发"},{"y":null,"t":"","cn":"1776","world":"《独立宣言》发表，标志美国建国 亚当斯密发表《国富论》"},{"y":null,"t":"","cn":"1783","world":"英国承认美国独立"},{"y":null,"t":"","cn":"1785","world":"瓦特改良蒸汽机投入工业生产"},{"y":null,"t":"","cn":"1787","world":"美国制定联邦宪法，确立中央集权、三权分立、有限政府原则 康德的《纯粹理性批判》再版"},{"y":null,"t":"","cn":"1789","world":"美国联邦制；法国大革命；《人权宣言》"},{"y":null,"t":"","cn":"1792","world":"法兰西第一共和国成立"},{"y":null,"t":"","cn":"1794","world":"新古典主义画家大卫创作《马拉之死》"},{"y":null,"t":"","cn":"1799","world":"拿破仑建立军事独裁统治"},{"y":null,"t":"","cn":"1804","world":"法兰西第一帝国建立，拿破仑颁布《民法典》；贝多芬创作《英雄》交响曲 法属海地独立，建立拉丁美洲第一个独立的国家"},{"y":null,"t":"","cn":"1807","world":"美国富尔顿制成汽船 19世纪初拉马克提出早期进化论"},{"y":null,"t":"","cn":"1814","world":"英国史蒂芬孙发明火车； 拿破仑下台，波旁王朝复辟"},{"y":null,"t":"","cn":"1815","world":"维也纳体系建立"}]},{"color":"purple","title":"中外对照·工业革命扩展","site":"伦敦","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"20 组同年对照"}],"points":["<b>1816</b>　中国：1816　‖　世界：英国实行金本位制","<b>1822</b>　中国：1822　‖　世界：巴西独立；拉美地区考迪罗独裁兴起","<b>1823</b>　中国：1823　‖　世界：门罗宣言","<b>1825</b>　中国：1825　‖　世界：英国爆发第一次资本主义经济危机 俄国十二月党人起义","<b>1826</b>　中国：1826　‖　世界：西属拉丁美洲在玻利瓦尔、圣马丁等人领导下，基本实现独立","<b>1830</b>　中国：1830　‖　世界：德拉克洛瓦创作《自由引导人民》 司汤达《红与黑》；法国七月王朝","<b>1831</b>　中国：1831　‖　世界：法国里昂工人起义（1831,1834）","<b>1832</b>　中国：1832　‖　世界：英国议会改革，工业资产阶级掌权","<b>1836</b>　中国：1836　‖　世界：英国宪章运动（1839,42,48出现高潮）","<b>1839</b>　中国：林则徐领导虎门销烟  1839　‖　世界：维多利亚女王在位（1837——1901）","<b>1840</b>　中国：鸦片战争；中国文化受西方影响增强 清朝后期(1840——1912)　‖　世界：英国完成工业革命","<b>1841</b>　中国：《四洲志》刊行；三元里抗英　‖　世界：巴尔扎克创作《人间喜剧》","<b>1844</b>　中国：中美《望厦条约》中法《黄埔条约》　‖　世界：德国西里西亚工人起义","<b>1848</b>　中国：（1850咸丰登基）　‖　世界：欧洲大革命；法兰西第二共和国； 《共产党宣言》发表，马克思主义诞生","<b>1851</b>　中国：太平天国运动兴起　‖　世界：第一届世界博览会；","<b>1853</b>　中国：太平天国定都天京颁布《天朝田亩制度》　‖　世界：“黑船事件”打开日本国门，次年《日美亲善条约》签定","<b>1856</b>　中国：第二次鸦片战争（自然经济逐步解体）；天京变乱　‖　世界：托克维尔《旧制度与大革命》","<b>1858</b>　中国：《天津条约》、《瑷珲条约》签订　‖　世界：《日美友好通商条约》日本开国通商","<b>1859</b>　中国：洪仁玕《资政新篇》　‖　世界：达尔文发表《物种起源》主张自然选择","<b>1860</b>　中国：英法联军火烧圆明园；《北京条约》签订　‖　世界：林肯当选美国总统"],"items":[{"y":null,"t":"","cn":"1816","world":"英国实行金本位制"},{"y":null,"t":"","cn":"1822","world":"巴西独立；拉美地区考迪罗独裁兴起"},{"y":null,"t":"","cn":"1823","world":"门罗宣言"},{"y":null,"t":"","cn":"1825","world":"英国爆发第一次资本主义经济危机 俄国十二月党人起义"},{"y":null,"t":"","cn":"1826","world":"西属拉丁美洲在玻利瓦尔、圣马丁等人领导下，基本实现独立"},{"y":null,"t":"","cn":"1830","world":"德拉克洛瓦创作《自由引导人民》 司汤达《红与黑》；法国七月王朝"},{"y":null,"t":"","cn":"1831","world":"法国里昂工人起义（1831,1834）"},{"y":null,"t":"","cn":"1832","world":"英国议会改革，工业资产阶级掌权"},{"y":null,"t":"","cn":"1836","world":"英国宪章运动（1839,42,48出现高潮）"},{"y":null,"t":"","cn":"林则徐领导虎门销烟  1839","world":"维多利亚女王在位（1837——1901）"},{"y":1840,"t":"1840","cn":"鸦片战争；中国文化受西方影响增强 清朝后期(1840——1912)","world":"英国完成工业革命"},{"y":1841,"t":"1841","cn":"《四洲志》刊行；三元里抗英","world":"巴尔扎克创作《人间喜剧》"},{"y":1844,"t":"1844","cn":"中美《望厦条约》中法《黄埔条约》","world":"德国西里西亚工人起义"},{"y":1848,"t":"1848","cn":"（1850咸丰登基）","world":"欧洲大革命；法兰西第二共和国； 《共产党宣言》发表，马克思主义诞生"},{"y":1851,"t":"1851","cn":"太平天国运动兴起","world":"第一届世界博览会；"},{"y":1853,"t":"1853","cn":"太平天国定都天京颁布《天朝田亩制度》","world":"“黑船事件”打开日本国门，次年《日美亲善条约》签定"},{"y":1856,"t":"1856","cn":"第二次鸦片战争（自然经济逐步解体）；天京变乱","world":"托克维尔《旧制度与大革命》"},{"y":1858,"t":"1858","cn":"《天津条约》、《瑷珲条约》签订","world":"《日美友好通商条约》日本开国通商"},{"y":1859,"t":"1859","cn":"洪仁玕《资政新篇》","world":"达尔文发表《物种起源》主张自然选择"},{"y":1860,"t":"1860","cn":"英法联军火烧圆明园；《北京条约》签订","world":"林肯当选美国总统"}]},{"color":"purple","title":"中外对照·洋务运动与瓜分狂潮","site":"上海","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"20 组同年对照"}],"points":["<b>1861</b>　中国：洋务运动拉开中国近代化的序幕 曾国藩创办安庆内军械所； 设总理衙门（同治登基）　‖　世界：俄国亚历山大二世改革；美国内战爆发","<b>1863</b>　中国：京师同文馆（1862）　‖　世界：赫胥黎《人类在自然界中的位置》","<b>1864</b>　中国：太平天国运动失败　‖　世界：第一国际在伦敦成立 现实主义画家米勒创作《牧羊女与羊群》","<b>1865</b>　中国：李鸿章创办江南制造总局　‖　世界：林肯遇刺","<b>1866</b>　中国：海关试办近代邮政　‖　世界：西门子发明发电机第二次工业革命开始","<b>1868</b>　中国：自明代以来兴旺发达的晋商群体（盐业、票号为主）走向衰落 民族资本主义兴起（1869发昌机器厂）　‖　世界：德川幕府瓦解，日本明治维新开始","<b>1872</b>　中国：《申报》；李鸿章创办轮船招商局　‖　世界：莫奈回到法国创作《日出印象》","<b>1873</b>　中国：汉口《昭文新报》国人办报先例　‖　世界：经济危机爆发推动自由主义向垄断过渡","<b>1875</b>　中国：（1874光绪登基）同光年间京剧走向成熟和兴盛　‖　世界：《法兰西第三共和国宪法》颁布，标志法国共和政体最终确立","<b>1877</b>　中国：左宗棠收复新疆 福建巡抚丁日昌在台湾架设第一条电报线　‖　世界：1879年易卜生（现代戏剧之父）创作《玩偶之家》","<b>1881</b>　中国：中国自建的第一条铁路-唐胥铁路建成　‖　世界：非洲苏丹爆发大起义（反英）","<b>1884</b>　中国：清政府在新疆地区正式建省　‖　世界：英法德等召开柏林会议，确定“有效占领”原则瓜分非洲。","<b>1885</b>　中国：镇南关大捷；中法《越南条款》，法国占领越南；台湾建省　‖　世界：印度成立国大党，积极要求民族平等和自治","<b>1890</b>　中国：张之洞创办汉阳铁厂　‖　世界：梵高的《红色葡萄园》出售","<b>1894</b>　中国：甲午战争；张謇中状元 孙中山在檀香山创办兴中会　‖　世界：意大利侵略埃塞俄比亚（1896埃获胜）","<b>1895</b>　中国：《马关条约》签订；三国干涉还辽； 公车上书；中体西用概念明确被使用；　‖　世界：法国人卢米埃尔兄弟发明电影； 意大利人马可尼发明无线电通讯","<b>1898</b>　中国：戊戌变法；义和团运动；　‖　世界：美西战争（重新瓜分殖民地的第一次帝国主义战争）；俄国社会民主工党成立","<b>1900</b>　中国：八国联军侵华战争（俄美日奥意德英法）　‖　世界：德国科学家普朗克提出量子理论；列宁创办《火星报》，宣传马克思主义","<b>1901</b>　中国：《辛丑条约》签订；清末新政　‖　世界：19世纪末20世纪初世界市场最终形成。","<b>1903</b>　中国：梁启超提出“中华民族”的概念（1902）　‖　世界：布尔什维克党形成，列宁主义诞生； 美国莱特兄弟发明飞机"],"items":[{"y":1861,"t":"1861","cn":"洋务运动拉开中国近代化的序幕 曾国藩创办安庆内军械所； 设总理衙门（同治登基）","world":"俄国亚历山大二世改革；美国内战爆发"},{"y":1863,"t":"1863","cn":"京师同文馆（1862）","world":"赫胥黎《人类在自然界中的位置》"},{"y":1864,"t":"1864","cn":"太平天国运动失败","world":"第一国际在伦敦成立 现实主义画家米勒创作《牧羊女与羊群》"},{"y":1865,"t":"1865","cn":"李鸿章创办江南制造总局","world":"林肯遇刺"},{"y":1866,"t":"1866","cn":"海关试办近代邮政","world":"西门子发明发电机第二次工业革命开始"},{"y":1868,"t":"1868","cn":"自明代以来兴旺发达的晋商群体（盐业、票号为主）走向衰落 民族资本主义兴起（1869发昌机器厂）","world":"德川幕府瓦解，日本明治维新开始"},{"y":1872,"t":"1872","cn":"《申报》；李鸿章创办轮船招商局","world":"莫奈回到法国创作《日出印象》"},{"y":1873,"t":"1873","cn":"汉口《昭文新报》国人办报先例","world":"经济危机爆发推动自由主义向垄断过渡"},{"y":1875,"t":"1875","cn":"（1874光绪登基）同光年间京剧走向成熟和兴盛","world":"《法兰西第三共和国宪法》颁布，标志法国共和政体最终确立"},{"y":1877,"t":"1877","cn":"左宗棠收复新疆 福建巡抚丁日昌在台湾架设第一条电报线","world":"1879年易卜生（现代戏剧之父）创作《玩偶之家》"},{"y":1881,"t":"1881","cn":"中国自建的第一条铁路-唐胥铁路建成","world":"非洲苏丹爆发大起义（反英）"},{"y":1884,"t":"1884","cn":"清政府在新疆地区正式建省","world":"英法德等召开柏林会议，确定“有效占领”原则瓜分非洲。"},{"y":1885,"t":"1885","cn":"镇南关大捷；中法《越南条款》，法国占领越南；台湾建省","world":"印度成立国大党，积极要求民族平等和自治"},{"y":1890,"t":"1890","cn":"张之洞创办汉阳铁厂","world":"梵高的《红色葡萄园》出售"},{"y":1894,"t":"1894","cn":"甲午战争；张謇中状元 孙中山在檀香山创办兴中会","world":"意大利侵略埃塞俄比亚（1896埃获胜）"},{"y":1895,"t":"1895","cn":"《马关条约》签订；三国干涉还辽； 公车上书；中体西用概念明确被使用；","world":"法国人卢米埃尔兄弟发明电影； 意大利人马可尼发明无线电通讯"},{"y":1898,"t":"1898","cn":"戊戌变法；义和团运动；","world":"美西战争（重新瓜分殖民地的第一次帝国主义战争）；俄国社会民主工党成立"},{"y":1900,"t":"1900","cn":"八国联军侵华战争（俄美日奥意德英法）","world":"德国科学家普朗克提出量子理论；列宁创办《火星报》，宣传马克思主义"},{"y":1901,"t":"1901","cn":"《辛丑条约》签订；清末新政","world":"19世纪末20世纪初世界市场最终形成。"},{"y":1903,"t":"1903","cn":"梁启超提出“中华民族”的概念（1902）","world":"布尔什维克党形成，列宁主义诞生； 美国莱特兄弟发明飞机"}]},{"color":"purple","title":"中外对照·清末新政与一战","site":"南京","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"20 组同年对照"}],"points":["<b>1905</b>　中国：同盟会成立；三民主义提出； 《定军山》-中国电影诞生；科举制被废除　‖　世界：伊朗爆发立宪革命；爱因斯坦提出狭义相对论；日俄战争","<b>1908</b>　中国：清政府实行预备立宪； 上海出现有轨电车 京张铁路（1909）　‖　世界：英国殖民当局逮捕国大党领袖提拉克，引发孟买工人政治总罢工，表明印度无产阶级开始登上政治斗争的舞台","<b>1912</b>　中国：中华民国成立；清帝退位； 颁布《临时约法》；袁世凯上台 南京临时政府(1912.1—3) 袁世凯独裁 (1912.3—1916.6) 军阀混战(1917 -1924)　‖　世界：第一次巴尔干战争","<b>1914</b>　中国：民族资本主义短暂春天　‖　世界：第一次世界大战；第一次马恩河战役 巴拿马运河开通；美国开通世界第一条空中航线","<b>1915</b>　中国：日本提出“二十一条”要求，袁世凯被迫签订不平等的“中日民四条约” 护国运动开始；新文化运动兴起；《新青年》　‖　世界：罗曼罗兰获得诺贝尔文学奖（1916）","<b>1916</b>　中国：袁世凯被迫取消帝制，恢复中华民国纪年　‖　世界：凡尔登战役和索姆河战役，日德兰海战","<b>1917</b>　中国：文学革命开始；府院之争，张勋复辟，护法运动　‖　世界：俄国十月革命胜利，世界现代史开端 墨西哥立宪；美中加入协约国","<b>1918</b>　中国：李大钊《布尔什维主义的胜利》　‖　世界：第一部社会主义性质宪法（苏俄）；第一次世界大战以同盟国失败结束； 苏俄实施战时共产主义政策","<b>1919</b>　中国：五四运动；新民主主义革命开端 李大钊《我的马克思主义观》　‖　世界：巴黎和会《凡尔赛和约》；凡华体系； 墨索里尼成立“战斗的意大利法西斯”","<b>1921</b>　中国：中共一大，标志中共成立　‖　世界：战时共产主义政策失败，新经济政策颁布；日本军部法西斯运动开始","<b>1922</b>　中国：中共二大，制定民主革命纲领　‖　世界：苏联成立；华盛顿会议，签订《九国公约》等国际条约；埃及独立；（20世纪第一次民族民主运动高潮）","<b>1923</b>　中国：中共三大，确定“党内合作”　‖　世界：埃及颁布第一部宪法","<b>1924</b>　中国：国民党一大召开，国民革命运动兴起； 新三民主义提出；黄埔军校创立； 国民政府时期 广州 (1925—1927) 武汉 (1927—1928) 南京 (1927—1949)　‖　世界：列宁逝世；第一部苏联宪法确定苏联为统一的联盟国家","<b>1925</b>　中国：孙中山逝世；广州国民政府建立 毛泽东发表《中国社会各阶级的分析》　‖　世界：斯大林开始推行工业化方针 爱尔兰作家萧伯纳获得诺贝尔文学奖","<b>1926</b>　中国：北伐战争开始（国民大革命时期或第一次国内战争1924—1927）　‖　世界：印尼共产党领导起义反对荷兰殖民统治；尼加拉瓜桑地诺领导反独裁斗争，1933年成功；英国人贝尔德发明电视","<b>1927</b>　中国：年初，国民政府由广州迁往武汉 3月，《湖南农民运动考察报告》发表 4月，国民革命运动失败；（蒋介石叛变） 7月，汪精卫 “分共” 8月，中共发动南昌起义，国共十年对峙开始，八七会议，秋收起义； 9月，宁汉合流，南京国民政府建立 10月，建立井冈山革命根据地，《井冈山的斗争》找到农村包围城市的道路，　‖　世界：苏联：联共十五大，农业集体化开始 日本东方会议确立“征服满蒙”方针； 印尼苏加诺等人成立印尼民族党，采取与殖民当局不合作政策，争取民族独立","<b>1928</b>　中国：东北易帜，南京国民政府形式上统一中国 朱毛会师； 毛泽东《中国的红色政权为什么能够存在》 国共十年对峙或第二次国内革命战争时期　‖　世界：苏联开始第一个五年计划 《白里安—凯洛格公约》（非战公约）","<b>1929</b>　中国：古田会议　‖　世界：29——33年资本主义世界经济大危机","<b>1930</b>　中国：《星星之火可以燎原》；蒋介石围剿根据地　‖　世界：1930-1934年，印度非暴力不合作运动第二阶段——“食盐进军”、文明不服从","<b>1933</b>　中国：长城抗战；国民党发动第五次围剿　‖　世界：罗斯福实行\"新政\"；希特勒上台"],"items":[{"y":1905,"t":"1905","cn":"同盟会成立；三民主义提出； 《定军山》-中国电影诞生；科举制被废除","world":"伊朗爆发立宪革命；爱因斯坦提出狭义相对论；日俄战争"},{"y":1908,"t":"1908","cn":"清政府实行预备立宪； 上海出现有轨电车 京张铁路（1909）","world":"英国殖民当局逮捕国大党领袖提拉克，引发孟买工人政治总罢工，表明印度无产阶级开始登上政治斗争的舞台"},{"y":1912,"t":"1912","cn":"中华民国成立；清帝退位； 颁布《临时约法》；袁世凯上台 南京临时政府(1912.1—3) 袁世凯独裁 (1912.3—1916.6) 军阀混战(1917 -1924)","world":"第一次巴尔干战争"},{"y":1914,"t":"1914","cn":"民族资本主义短暂春天","world":"第一次世界大战；第一次马恩河战役 巴拿马运河开通；美国开通世界第一条空中航线"},{"y":1915,"t":"1915","cn":"日本提出“二十一条”要求，袁世凯被迫签订不平等的“中日民四条约” 护国运动开始；新文化运动兴起；《新青年》","world":"罗曼罗兰获得诺贝尔文学奖（1916）"},{"y":1916,"t":"1916","cn":"袁世凯被迫取消帝制，恢复中华民国纪年","world":"凡尔登战役和索姆河战役，日德兰海战"},{"y":1917,"t":"1917","cn":"文学革命开始；府院之争，张勋复辟，护法运动","world":"俄国十月革命胜利，世界现代史开端 墨西哥立宪；美中加入协约国"},{"y":1918,"t":"1918","cn":"李大钊《布尔什维主义的胜利》","world":"第一部社会主义性质宪法（苏俄）；第一次世界大战以同盟国失败结束； 苏俄实施战时共产主义政策"},{"y":1919,"t":"1919","cn":"五四运动；新民主主义革命开端 李大钊《我的马克思主义观》","world":"巴黎和会《凡尔赛和约》；凡华体系； 墨索里尼成立“战斗的意大利法西斯”"},{"y":1921,"t":"1921","cn":"中共一大，标志中共成立","world":"战时共产主义政策失败，新经济政策颁布；日本军部法西斯运动开始"},{"y":1922,"t":"1922","cn":"中共二大，制定民主革命纲领","world":"苏联成立；华盛顿会议，签订《九国公约》等国际条约；埃及独立；（20世纪第一次民族民主运动高潮）"},{"y":1923,"t":"1923","cn":"中共三大，确定“党内合作”","world":"埃及颁布第一部宪法"},{"y":1924,"t":"1924","cn":"国民党一大召开，国民革命运动兴起； 新三民主义提出；黄埔军校创立； 国民政府时期 广州 (1925—1927) 武汉 (1927—1928) 南京 (1927—1949)","world":"列宁逝世；第一部苏联宪法确定苏联为统一的联盟国家"},{"y":1925,"t":"1925","cn":"孙中山逝世；广州国民政府建立 毛泽东发表《中国社会各阶级的分析》","world":"斯大林开始推行工业化方针 爱尔兰作家萧伯纳获得诺贝尔文学奖"},{"y":1926,"t":"1926","cn":"北伐战争开始（国民大革命时期或第一次国内战争1924—1927）","world":"印尼共产党领导起义反对荷兰殖民统治；尼加拉瓜桑地诺领导反独裁斗争，1933年成功；英国人贝尔德发明电视"},{"y":1927,"t":"1927","cn":"年初，国民政府由广州迁往武汉 3月，《湖南农民运动考察报告》发表 4月，国民革命运动失败；（蒋介石叛变） 7月，汪精卫 “分共” 8月，中共发动南昌起义，国共十年对峙开始，八七会议，秋收起义； 9月，宁汉合流，南京国民政府建立 10月，建立井冈山革命根据地，《井冈山的斗争》找到农村包围城市的道路，","world":"苏联：联共十五大，农业集体化开始 日本东方会议确立“征服满蒙”方针； 印尼苏加诺等人成立印尼民族党，采取与殖民当局不合作政策，争取民族独立"},{"y":1928,"t":"1928","cn":"东北易帜，南京国民政府形式上统一中国 朱毛会师； 毛泽东《中国的红色政权为什么能够存在》 国共十年对峙或第二次国内革命战争时期","world":"苏联开始第一个五年计划 《白里安—凯洛格公约》（非战公约）"},{"y":1929,"t":"1929","cn":"古田会议","world":"29——33年资本主义世界经济大危机"},{"y":1930,"t":"1930","cn":"《星星之火可以燎原》；蒋介石围剿根据地","world":"1930-1934年，印度非暴力不合作运动第二阶段——“食盐进军”、文明不服从"},{"y":1933,"t":"1933","cn":"长城抗战；国民党发动第五次围剿","world":"罗斯福实行\"新政\"；希特勒上台"}]},{"color":"purple","title":"中外对照·国民革命与抗战","site":"@109.49,36.60","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"20 组同年对照"}],"points":["<b>1935</b>　中国：遵义会议；华北事变；一二九运动 瓦窑堡会议提出建立抗日民族统一战线 国民经济建设运动和币制改革　‖　世界：意大利侵略埃塞俄比亚 《浮华世家》世界上第一部彩色电影","<b>1936</b>　中国：会宁会师，长征胜利；西安事变（12.12），抗日民族统一战线初步形成　‖　世界：日本建立法西斯政权，德意结成轴心国集团，亚洲和欧洲形成两个战争策源地； 《就业、利息和货币通论》凯恩斯主义 《苏联宪法》颁布，斯大林模式形成","<b>1937</b>　中国：7月，七七事变，全民族抗战开始； 8月，洛川会议，提出全面抗战路线 9月第二次国共合作，抗日民族统一战线正式建立；红军改编为八路军和新四军； 淞沪会战（8-11月）、太原会战（平型关）；忻口会战；12月13日南京大屠杀 全面抗战　‖　世界：毕加索《格尔尼卡》 苏联工业产值欧洲第一，世界第二","<b>1938</b>　中国：徐州会战（台儿庄战役）；毛泽东《论持久战》；武汉会战（10月，相持阶段）；　‖　世界：德国吞并奥地利；慕尼黑阴谋","<b>第二次世界大战</b>　中国：1939　‖　世界：德国闪击波兰，二战全面爆发","<b>1940</b>　中国：毛泽东发表《新民主主义论》；百团大战；伪南京国民政府；  1940　‖　世界：第一台彩电在美国问世；法国投降","<b>1941</b>　中国：皖南事变；第三次长沙会战；陕甘宁边区实行三三制；南泥湾开展大生产运动；  1941　‖　世界：苏德战争开始；《大西洋宪章》； 日军偷袭珍珠港，太平洋战争爆发； 埃塞俄比亚复国；","<b>1942</b>　中国：中国远征军入缅作战；整风运动；双减双交  1942　‖　世界：《联合国家宣言》世界反法西斯同盟成立；中途岛战役、斯大林格勒战役","<b>1943</b>　中国：1943　‖　世界：《开罗宣言》","<b>1944</b>　中国：1944　‖　世界：布雷顿森林体系建立；诺曼底登陆","<b>1945</b>　中国：中共七大召开，《论联合政府》发表，毛泽东思想确立为指导思想；抗战胜利；台湾光复；重庆谈判，《双十协定》签订  1945　‖　世界：雅尔塔会议；美国研制原子弹成功； 德国、日本投降；联合国成立 国际货币基金组织和国际复兴开发银行","<b>1946</b>　中国：国民党发动全面内战，人民解放战争开始 解放战争或第三次国内革命战争　‖　世界：电脑在美国问世；丘吉尔发表铁幕演说","<b>1947</b>　中国：刘邓大军挺进大别山，解放战争进入战略反攻阶段；《中国土地法大纲》；内蒙古自治区成立　‖　世界：杜鲁门主义出台；马歇尔计划； 国际法院建立；关贸总协定签订 欧洲九国共产党和工人党情报局； 印巴分治；","<b>1948</b>　中国：三大战役：辽沈、淮海、平津　‖　世界：朝鲜分裂","<b>1949</b>　中国：3月，七届二中全会召开； 4月，北平谈判；渡江战役； 6月，《论人民民主专政》 9月中国人民政治协商会议召开，通过《共同纲领》；　‖　世界：北约组织成立； 第一次柏林危机； 德国分裂；","<b>1950</b>　中国：《中苏友好同盟条约》；抗美援朝 《土地改革法》，实行农民土地所有制　‖　世界：朝鲜战争爆发；美国黑人民权运动兴起","<b>1951</b>　中国：西藏和平解放；三反五反；　‖　世界：欧洲煤钢共同体建立，欧洲一体化开始","<b>1953</b>　中国：过渡时期总路线；和平共处五项原则提出； 三大改造；一五计划（57年提前完成）  社会主义革命　‖　世界：赫鲁晓夫上台 板门店停战协定签署","<b>1954</b>　中国：一届人大召开，颁布《宪法》； 民族区域自治制度建立；参加日内瓦会议　‖　世界：海明威《老人与海》获得诺贝尔奖","<b>1955</b>　中国：参加万隆会议，提出“求同存异”方针　‖　世界：华约成立，两大军事集团对峙格局形成"],"items":[{"y":1935,"t":"1935","cn":"遵义会议；华北事变；一二九运动 瓦窑堡会议提出建立抗日民族统一战线 国民经济建设运动和币制改革","world":"意大利侵略埃塞俄比亚 《浮华世家》世界上第一部彩色电影"},{"y":1936,"t":"1936","cn":"会宁会师，长征胜利；西安事变（12.12），抗日民族统一战线初步形成","world":"日本建立法西斯政权，德意结成轴心国集团，亚洲和欧洲形成两个战争策源地； 《就业、利息和货币通论》凯恩斯主义 《苏联宪法》颁布，斯大林模式形成"},{"y":1937,"t":"1937","cn":"7月，七七事变，全民族抗战开始； 8月，洛川会议，提出全面抗战路线 9月第二次国共合作，抗日民族统一战线正式建立；红军改编为八路军和新四军； 淞沪会战（8-11月）、太原会战（平型关）；忻口会战；12月13日南京大屠杀 全面抗战","world":"毕加索《格尔尼卡》 苏联工业产值欧洲第一，世界第二"},{"y":1938,"t":"1938","cn":"徐州会战（台儿庄战役）；毛泽东《论持久战》；武汉会战（10月，相持阶段）；","world":"德国吞并奥地利；慕尼黑阴谋"},{"y":null,"t":"第二次世界大战","cn":"1939","world":"德国闪击波兰，二战全面爆发"},{"y":null,"t":"","cn":"毛泽东发表《新民主主义论》；百团大战；伪南京国民政府；  1940","world":"第一台彩电在美国问世；法国投降"},{"y":null,"t":"","cn":"皖南事变；第三次长沙会战；陕甘宁边区实行三三制；南泥湾开展大生产运动；  1941","world":"苏德战争开始；《大西洋宪章》； 日军偷袭珍珠港，太平洋战争爆发； 埃塞俄比亚复国；"},{"y":null,"t":"","cn":"中国远征军入缅作战；整风运动；双减双交  1942","world":"《联合国家宣言》世界反法西斯同盟成立；中途岛战役、斯大林格勒战役"},{"y":null,"t":"","cn":"1943","world":"《开罗宣言》"},{"y":null,"t":"","cn":"1944","world":"布雷顿森林体系建立；诺曼底登陆"},{"y":null,"t":"","cn":"中共七大召开，《论联合政府》发表，毛泽东思想确立为指导思想；抗战胜利；台湾光复；重庆谈判，《双十协定》签订  1945","world":"雅尔塔会议；美国研制原子弹成功； 德国、日本投降；联合国成立 国际货币基金组织和国际复兴开发银行"},{"y":1946,"t":"1946","cn":"国民党发动全面内战，人民解放战争开始 解放战争或第三次国内革命战争","world":"电脑在美国问世；丘吉尔发表铁幕演说"},{"y":1947,"t":"1947","cn":"刘邓大军挺进大别山，解放战争进入战略反攻阶段；《中国土地法大纲》；内蒙古自治区成立","world":"杜鲁门主义出台；马歇尔计划； 国际法院建立；关贸总协定签订 欧洲九国共产党和工人党情报局； 印巴分治；"},{"y":1948,"t":"1948","cn":"三大战役：辽沈、淮海、平津","world":"朝鲜分裂"},{"y":1949,"t":"1949","cn":"3月，七届二中全会召开； 4月，北平谈判；渡江战役； 6月，《论人民民主专政》 9月中国人民政治协商会议召开，通过《共同纲领》；","world":"北约组织成立； 第一次柏林危机； 德国分裂；"},{"y":1950,"t":"1950","cn":"《中苏友好同盟条约》；抗美援朝 《土地改革法》，实行农民土地所有制","world":"朝鲜战争爆发；美国黑人民权运动兴起"},{"y":1951,"t":"1951","cn":"西藏和平解放；三反五反；","world":"欧洲煤钢共同体建立，欧洲一体化开始"},{"y":1953,"t":"1953","cn":"过渡时期总路线；和平共处五项原则提出； 三大改造；一五计划（57年提前完成）  社会主义革命","world":"赫鲁晓夫上台 板门店停战协定签署"},{"y":1954,"t":"1954","cn":"一届人大召开，颁布《宪法》； 民族区域自治制度建立；参加日内瓦会议","world":"海明威《老人与海》获得诺贝尔奖"},{"y":1955,"t":"1955","cn":"参加万隆会议，提出“求同存异”方针","world":"华约成立，两大军事集团对峙格局形成"}]},{"color":"purple","title":"中外对照·解放战争至冷战","site":"北京","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"18 组同年对照"}],"points":["<b>1956</b>　中国：中共八大；《论十大关系》；“双百”方针； 三大改造完成，社会主义制度确立； “长期共存，相互监督”方针　‖　世界：埃及收回苏伊士运河主权； 苏共二十大","<b>1957</b>　中国：《关于正确处理人民内部矛盾的问题》 全面建设社会主义　‖　世界：加纳是二战后撒哈拉沙漠以南第一个独立国家；苏联发射世界第一颗人造卫星","<b>1958</b>　中国：社会主义总路线；“大跃进”运动、人民公社化运动；中苏关系破裂　‖　世界：欧洲经济共同体和原子能共同体（《罗马条约》）","<b>1960</b>　中国：提出八字方针，纠正左倾，调整经济　‖　世界：17个非洲国家独立；非洲年","<b>1964</b>　中国：成功研制原子弹；半工半读教育方针；开展三线建设；周恩来提出“四个现代化”　‖　世界：赫鲁晓夫下台；七十七国集团成立；日本“东海道新干线”通车；《国际古迹保护与修复宪章》","<b>1965</b>　中国：西藏自治区成立；中国人工合成牛胰岛素　‖　世界：勃涅日列夫开始建立新经济体制","<b>1967</b>　中国：氢弹研制成功　‖　世界：欧共体成立；东盟成立； 日本成为资本主义世界第二大经济体","<b>1969</b>　中国：珍宝岛事件；北京地铁1号线通车　‖　世界：互联网在美国诞生；阿波罗11号登月","<b>1971</b>　中国：重返联合国；乒乓外交；　‖　世界：布雷顿森林体系瓦解；","<b>1972</b>　中国：尼克松访华，签署《中美联合公报》； 田中角荣访华，中日邦交正常化　‖　世界：《保护世界文化和自然遗产公约》","<b>1973</b>　中国：袁隆平成功研制出杂交水稻　‖　世界：石油危机；美国人马丁库珀发明手机；","<b>1979</b>　中国：《告台湾同胞书》两岸停火；中美建交　‖　世界：撒切尔夫人上台，实行私有化政策，减少社会福利；苏联入侵阿富汗","<b>1981</b>　中国：中共十一届六中全会，通过《关于建国以来党的若干历史问题的决议》；“叶九条”　‖　世界：里根就职，运用货币学派和供给学派理论治疗滞涨危机","<b>1987</b>　中国：中葡签署澳门问题联合声明；“一个中心两个基本点”；社会主义初级阶段理论；　‖　世界：日本在此前后超过苏联成为世界第二大经济体，开始谋取政治大国地位","<b>1989</b>　中国：中苏关系正常化　‖　世界：东欧剧变；APEC成立；","<b>1990</b>　中国：海峡交流基金会成立；浦东开放　‖　世界：民主德国并入联邦德国，两德统一 纳米比亚独立（殖民时代终结）","<b>多极化和全球化时代</b>　中国：海峡两岸关系协会成立 1991　‖　世界：《阿拉木图宣言》苏联解体；","<b>1992</b>　中国：邓小平南巡讲话；“九二共识” 中共十四大，提出建立社会主义市场经济 1992　‖　世界：《欧洲联盟条约》（马斯特里赫特）"],"items":[{"y":1956,"t":"1956","cn":"中共八大；《论十大关系》；“双百”方针； 三大改造完成，社会主义制度确立； “长期共存，相互监督”方针","world":"埃及收回苏伊士运河主权； 苏共二十大"},{"y":1957,"t":"1957","cn":"《关于正确处理人民内部矛盾的问题》 全面建设社会主义","world":"加纳是二战后撒哈拉沙漠以南第一个独立国家；苏联发射世界第一颗人造卫星"},{"y":1958,"t":"1958","cn":"社会主义总路线；“大跃进”运动、人民公社化运动；中苏关系破裂","world":"欧洲经济共同体和原子能共同体（《罗马条约》）"},{"y":1960,"t":"1960","cn":"提出八字方针，纠正左倾，调整经济","world":"17个非洲国家独立；非洲年"},{"y":1964,"t":"1964","cn":"成功研制原子弹；半工半读教育方针；开展三线建设；周恩来提出“四个现代化”","world":"赫鲁晓夫下台；七十七国集团成立；日本“东海道新干线”通车；《国际古迹保护与修复宪章》"},{"y":1965,"t":"1965","cn":"西藏自治区成立；中国人工合成牛胰岛素","world":"勃涅日列夫开始建立新经济体制"},{"y":1967,"t":"1967","cn":"氢弹研制成功","world":"欧共体成立；东盟成立； 日本成为资本主义世界第二大经济体"},{"y":1969,"t":"1969","cn":"珍宝岛事件；北京地铁1号线通车","world":"互联网在美国诞生；阿波罗11号登月"},{"y":1971,"t":"1971","cn":"重返联合国；乒乓外交；","world":"布雷顿森林体系瓦解；"},{"y":1972,"t":"1972","cn":"尼克松访华，签署《中美联合公报》； 田中角荣访华，中日邦交正常化","world":"《保护世界文化和自然遗产公约》"},{"y":1973,"t":"1973","cn":"袁隆平成功研制出杂交水稻","world":"石油危机；美国人马丁库珀发明手机；"},{"y":1979,"t":"1979","cn":"《告台湾同胞书》两岸停火；中美建交","world":"撒切尔夫人上台，实行私有化政策，减少社会福利；苏联入侵阿富汗"},{"y":1981,"t":"1981","cn":"中共十一届六中全会，通过《关于建国以来党的若干历史问题的决议》；“叶九条”","world":"里根就职，运用货币学派和供给学派理论治疗滞涨危机"},{"y":1987,"t":"1987","cn":"中葡签署澳门问题联合声明；“一个中心两个基本点”；社会主义初级阶段理论；","world":"日本在此前后超过苏联成为世界第二大经济体，开始谋取政治大国地位"},{"y":1989,"t":"1989","cn":"中苏关系正常化","world":"东欧剧变；APEC成立；"},{"y":1990,"t":"1990","cn":"海峡交流基金会成立；浦东开放","world":"民主德国并入联邦德国，两德统一 纳米比亚独立（殖民时代终结）"},{"y":null,"t":"多极化和全球化时代","cn":"海峡两岸关系协会成立 1991","world":"《阿拉木图宣言》苏联解体；"},{"y":null,"t":"","cn":"邓小平南巡讲话；“九二共识” 中共十四大，提出建立社会主义市场经济 1992","world":"《欧洲联盟条约》（马斯特里赫特）"}]},{"color":"purple","title":"中外对照·改革开放与全球化","site":"上海","era":"中外对照","cat":"中外对照","sourceType":"compare","sources":[{"book":"高考中外历史大事年表（2026修订，纲要选必融合版）","loc":"11 组同年对照"}],"points":["<b>1993</b>　中国：中国互联网开通；十四届三中全会； 1993　‖　世界：欧盟成立；克林顿开创美国“新经济”","<b>1994</b>　中国：1994　‖　世界：北美自由贸易区成立","<b>1995</b>　中国：提出“科教兴国”战略 1995　‖　世界：WTO成立","<b>1997</b>　中国：7.1香港回归；中共十五大；中国东盟10+1 1997　‖　世界：亚洲金融危机；","<b>1999</b>　中国：12.20澳门回归 九届人大二次会议，依法治国写入宪法 1999　‖　世界：欧元；科索沃战争；二十国集团成立； 巴拿马收回运河区全部主权","<b>2001</b>　中国：上海合作组织成立；中国加入WTO 2001　‖　世界：美国911事件；美国发动阿富汗战争","<b>2002</b>　中国：三个代表写入党章，确立为指导思想 2002　‖　世界：非洲联盟成立","<b>2003</b>　中国：中国载人航天获得成功 2003　‖　世界：伊拉克战争；《保护非物质文化遗产公约》","<b>2015</b>　中国：两岸领导人在新加坡会面，屠呦呦获奖 2015　‖　世界：”亚投行“正式成立","<b>2016</b>　中国：2016　‖　世界：二十国集团领导人杭州峰会","<b>2019</b>　中国：2019　‖　世界：亚洲文明对话大会在北京召开"],"items":[{"y":null,"t":"","cn":"中国互联网开通；十四届三中全会； 1993","world":"欧盟成立；克林顿开创美国“新经济”"},{"y":null,"t":"","cn":"1994","world":"北美自由贸易区成立"},{"y":null,"t":"","cn":"提出“科教兴国”战略 1995","world":"WTO成立"},{"y":null,"t":"","cn":"7.1香港回归；中共十五大；中国东盟10+1 1997","world":"亚洲金融危机；"},{"y":null,"t":"","cn":"12.20澳门回归 九届人大二次会议，依法治国写入宪法 1999","world":"欧元；科索沃战争；二十国集团成立； 巴拿马收回运河区全部主权"},{"y":null,"t":"","cn":"上海合作组织成立；中国加入WTO 2001","world":"美国911事件；美国发动阿富汗战争"},{"y":null,"t":"","cn":"三个代表写入党章，确立为指导思想 2002","world":"非洲联盟成立"},{"y":null,"t":"","cn":"中国载人航天获得成功 2003","world":"伊拉克战争；《保护非物质文化遗产公约》"},{"y":null,"t":"","cn":"两岸领导人在新加坡会面，屠呦呦获奖 2015","world":"”亚投行“正式成立"},{"y":null,"t":"","cn":"2016","world":"二十国集团领导人杭州峰会"},{"y":null,"t":"","cn":"2019","world":"亚洲文明对话大会在北京召开"}]},{"color":"gold","title":"纲要上6课·从隋唐盛世到五代十国（治乱兴衰）","site":"西安","era":"隋唐·五代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"纲要上","lesson":6,"title":"从隋唐盛世到五代十国"}],"points":["<b>隋朝兴亡</b>：581杨坚代周建隋（开皇之治），589灭陈统一；广设仓库、兴建东都洛阳、开通<b>大运河</b>（巩固统一、促进南北经济交流）；618炀帝江都被杀而亡（大兴土木+三征高丽）。","<b>唐朝鼎盛</b>：618李渊建唐；贞观、开元年间经济繁荣——曲辕犁、筒车，南青北白、唐三彩；长安为国际性大都会。","<b>安史之乱</b>(755-763)：边境增置军镇设节度使→外重内轻；玄宗后期怠政。影响：北方人口南迁促进南方经济发展、中央集权被削弱、唐朝由盛转衰。","<b>藩镇割据</b>：安史之乱期间与以后内地增设藩镇，政治自主权+经济财权+军事武装，持续100多年；评价具两面性——严重削弱统治，客观上延续唐王朝统治。","<b>唐灭亡与五代十国</b>：875黄巢起义沉重打击唐朝；907朱温废唐建后梁。五代十国是藩镇割据的延续和扩大；后周世宗柴荣改革为统一奠基。"]},{"color":"green","title":"纲要上6课·唐代民族交往与边疆经略","site":"西安","era":"隋唐·五代","cat":"民族关系","sourceType":"textbook","sources":[{"book":"纲要上","lesson":6,"title":"从隋唐盛世到五代十国"}],"points":["<b>交往方式</b>：战争、管辖、册封、和亲、会盟；特点：<b>政策开明、方式多样</b>。","<b>突厥</b>：贞观初年击败东突厥，草原各族尊唐太宗为「天可汗」；唐高宗联合回纥灭西突厥；先后设<b>安西都护府、北庭都护府</b>统辖天山南北。","<b>吐蕃</b>：7世纪前期松赞干布统一青藏高原；唐太宗时<b>文成公主入藏</b>和亲，促进汉藏友好与经济文化交流；9世纪中期唐蕃会盟。","<b>回纥与靺鞨</b>：唐玄宗册封回纥首领骨力裴罗为怀仁可汗（维吾尔族先民）；封靺鞨首领大祚荣为渤海郡王。","<b>评价</b>：唐代民族交往对祖国边疆地区的开发作出积极贡献。"]},{"color":"red","title":"纲要下12-13课·资本主义世界殖民体系的形成与亚非拉民族独立运动","site":"","era":"16—20世纪初","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":12,"title":"资本主义世界殖民体系的形成"},{"book":"纲要下","lesson":13,"title":"亚非拉民族独立运动"}],"points":["<b>殖民扩张三大区</b>：拉丁美洲殖民地化（西葡统治，拉丁语族得名「拉丁美洲」）；亚洲沦为殖民地半殖民地；列强瓜分非洲——<b>柏林会议</b>表面是瓜分原则，实为强盗间的分割协议，列强在非洲冲突成为一战重要因素。","<b>体系形成</b>：<b>19世纪末20世纪初</b>——亚洲绝大多数地区沦为殖民地半殖民地、非洲绝大部分成为殖民地、拉美实际上成为依附欧美的半殖民地；1914年世界约18亿人口中5亿多处于西方直接统治之下。","<b>根本原因</b>：资本主义经济具有开放性和扩张性，同资本主义发展到<b>帝国主义阶段</b>联系在一起。","<b>影响（双重性）</b>：破坏传统经济结构、带来深重灾难，被压迫人民反抗不断高涨；客观上传播先进生产方式与思想观念（客观进步性）；帝国主义扩张争夺孕育第一次世界大战。","<b>亚非拉觉醒</b>：拉美独立两阶段（18世纪末19世纪初建共和国、19世纪末20世纪初反帝反封建深入——1889巴西废君主、1910墨西哥革命与1917宪法）；亚洲觉醒（1885印度国大党、1908孟买政治总罢工、1905-1911伊朗立宪革命、辛亥革命建亚洲第一个共和国）；非洲以武装斗争为主要形式。"]},{"color":"blue","title":"纲要下16课·亚非拉民族民主运动的新高潮","site":"","era":"20世纪二三十年代","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":16,"title":"亚非拉民族民主运动的新高潮"}],"points":["<b>高潮原因</b>：一战削弱帝国主义、民族工业发展使民族资产阶级与无产阶级壮大；民族自决原则成为斗争武器；十月革命的鼓舞；战胜国重新瓜分殖民地加深矛盾。","<b>亚洲</b>：印尼共产党反荷民族大起义、越南抗法；印度<b>甘地「非暴力不合作」</b>——以爱、真理和非暴力争取自治，动员群众同英印当局斗争；评价：打击殖民统治、增强民族自尊心自信心、群众基础广泛；但限制群众运动发展，反映印度民族资产阶级的妥协性。","<b>非洲</b>：埃及<b>华夫脱运动</b>（扎格鲁尔），1922年埃及成为独立君主立宪国家但英国保留驻军等特权；摩洛哥里夫共和国(1923)、埃塞俄比亚抗意（1941年恢复独立）。","<b>拉丁美洲</b>：桑地诺抗美斗争(1926-1933)迫使美军撤出、1934年桑地诺遇刺；<b>卡德纳斯改革</b>(1934-1940)——土地改革、发展教育、将石油行业收归国有，巩固资产阶级革命成果、引领墨西哥走向现代化。","<b>意义</b>：沉重打击帝国主义和殖民主义，<b>动摇了世界殖民体系</b>，成为影响国际秩序的重要因素。"]},{"color":"blue","title":"纲要下19课·资本主义国家的新变化","site":"","era":"20世纪下半叶","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":19,"title":"资本主义国家的新变化"}],"points":["<b>经济：国家宏观调控</b>——凯恩斯主义指导下加大公共开支、制订指导性经济计划、利用信贷利率税收杠杆、实行国有化；70年代初进入发展「黄金时期」；70年代「滞胀」后适当减少干预（混合经济）。实质是资本主义生产关系的局部调整。","<b>国际：国际经济组织</b>——1945年<b>国际货币基金组织</b>(短期贷款)与<b>世界银行</b>(长期贷款)、1947年<b>关税与贸易总协定</b>(1995年演变为WTO)；世界经济向制度化、体系化方向发展，也为美国霸权提供有利条件。","<b>科技：第三次科技革命</b>——20世纪40年代中期开始：原子能、电子计算机与互联网、空间与海洋技术、新材料、生物工程（多利羊）；使社会进入信息时代。","<b>社会结构</b>：农业工业就业人口比重下降、服务业增加；<b>「中间阶层」</b>人数增加，有利于社会稳定。","<b>福利国家</b>：国家构建社会保障体系保证个人和家庭经济安全；1948年英国率先建成（贝弗里奇报告为蓝本）；积极作用是缓和收入分配不平等、保持社会稳定，局限是加大财政负担、降低生产积极性、未触动生产资料所有制。","<b>社会运动与实质</b>：美国黑人民权运动（迫使国会通过民权法案）、妇女运动（获选举权）、60年代学生运动与反越战运动；总体实质是<b>资本主义制度的自我完善</b>，没有根本触及基本矛盾。"]},{"color":"purple","title":"纲要下20课·社会主义国家的发展与变化","site":"","era":"20世纪下半叶","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":20,"title":"社会主义国家的发展与变化"}],"points":["<b>苏联（斯大林模式）</b>：成就——国民经济恢复发展、爆炸原子弹氢弹、教育生活水平提高；问题——优先发展重工业致农轻落后、个人崇拜、高度集中的计划经济体制日益僵化。","<b>三次改革与解体</b>：赫鲁晓夫改革（重点农业，未突破斯大林模式）、勃列日涅夫改革、戈尔巴乔夫改革背离社会主义方向；1991年八一九事件加速解体，<b>1991年12月26日苏联解体</b>。原因：斯大林模式弊端（历史）、戈氏改革失误（直接）、西方「和平演变」（外部）。","<b>东欧</b>：大都采取苏联模式致国民经济比例失调；南斯拉夫最早改革（社会主义自治制度）；1989-1992年<b>东欧剧变</b>——社会制度根本性变化，民主德国并入联邦德国、南斯拉夫解体。","<b>教训</b>：苏联解体说明苏联高度集中的政治经济体制的失败，<b>不代表社会主义的失败</b>；国民经济比例必须协调、改革要适合本国国情、坚持党的领导。","<b>中国道路</b>：1956年基本完成三大改造、全面建设社会主义时期「两弹一星」、1978年十一届三中全会转折；中国特色社会主义深化了对人类社会发展规律的认识，是对世界社会主义理论和建设的重大贡献。"]},{"color":"blue","title":"纲要下21课·世界殖民体系的瓦解与新兴国家的发展","site":"","era":"20世纪下半叶","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":21,"title":"世界殖民体系的瓦解与新兴国家的发展"}],"points":["<b>崩溃原因</b>：二战削弱帝国主义力量；殖民地经济发展与民主意识增强；1955年<b>亚非会议</b>推动联合；联合国非殖民化活动推动；社会主义阵营支持。","<b>瓦解过程</b>：印巴分治；1952年埃及起义、<b>1956年纳赛尔宣布收回苏伊士运河主权</b>；1962年阿尔及利亚独立；<b>1960年17个非洲国家独立（「非洲年」）</b>；1959年古巴革命、1999年巴拿马收回运河区主权；1945-1991年90多个国家独立。","<b>历史意义</b>：实现民族解放与国家独立、直接导致世界殖民体系崩溃；冲击两极格局推动多极化；有利于建立公正合理的国际政治经济新秩序。","<b>发展中国家成就</b>：新加坡、韩国抓住产业结构调整机遇成为新兴工业化国家；海湾产油国「石油繁荣」；非洲1960-1975年工农业总产值约增一倍；巴西、墨西哥、阿根廷基本实现工业化。","<b>挑战与应对</b>：亚洲过分依赖国际资本和国际市场（1997年亚洲金融危机）；非洲发展最不平衡；拉美依赖出口贸易和外资、欠下巨额外债；共性——不平等的国际经济旧秩序、殖民主义遗留矛盾；应对：对内加快改革提高综合国力，对外加强合作、反对霸权主义。"]},{"color":"blue","title":"纲要下22课·世界多极化与经济全球化","site":"","era":"21世纪前后","cat":"世界史","sourceType":"textbook","sources":[{"book":"纲要下","lesson":22,"title":"世界多极化与经济全球化"}],"points":["<b>多极化</b>：冷战结束、两极格局消失，美国成为唯一超级大国但单边主义受抨击（2001年发动阿富汗战争）；「多强」力量发展，世界多极化趋势继续发展。","<b>经济全球化</b>：商品、服务、生产要素与信息跨国界流通规模扩大，主要表现为生产、贸易、科技、资本全球化；<b>实质</b>是以发达国家为主导、资本在全球的新一轮扩张；消极面——增加发展中国家经济失控的风险；曲折——英国脱欧公投、美国贸易保护等「逆全球化」现象。","<b>区域集团化</b>：<b>欧洲联盟</b>（经济一体化程度最高）、<b>北美自由贸易区</b>（发达国家与发展中国家组成）、<b>东南亚国家联盟</b>、<b>亚太经合组织</b>（层级最高领域最广）。","<b>社会信息化</b>：21世纪不可逆转的时代潮流；信息安全成为各国必须解决的现实问题。","<b>文化多样性</b>：世界文化的基本特征；应对——各国维护文化特性，中国在传承传播中华优秀文化的同时尊重世界文化多样性，促进和而不同、兼收并蓄的文明交流。"]},{"color":"gold","title":"选必一2课·西方国家古代和近代政治制度的演变","site":"","era":"古代—近代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":2,"title":"西方国家古代和近代政治制度的演变"}],"points":["<b>古希腊罗马</b>：雅典民主政治（实质建立在奴隶制之上；特征直接民主、人民主权、轮番而治、公民意识）与斯巴达寡头政治；罗马共和国具贵族寡头特征的混合政体→屋大维建<b>元首制</b>形成君主政治；局限——妇女、外侨、奴隶无政治资格。","<b>中古西欧</b>：以封君封臣制、庄园农奴制为基本特征，世俗王权与基督教会权力长期并立；法国<b>等级君主制</b>（14世纪初腓力四世召开三级会议，确立国王有权征税原则）；英国<b>议会君主制</b>（《大宪章》确立「王在法下」传统、1265年召开国会、14世纪进入议会君主制）。","<b>英国君主立宪制</b>：1689年<b>《权利法案》</b>确立（法律由议会制定、国王无权废止；未经议会同意不得征税和招募常备军）；18世纪形成内阁制度；1832年议会改革为工业资本主义发展提供保障。主线：国王权力削弱、议会权力增强。","<b>美国共和制</b>：1787年宪法——联邦制原则（纵向分权）、三权分立原则（横向分权）、人民主权原则（总统和议员民选）。<b>法国共和制</b>：1875年宪法（议会制共和制，总统经参议院同意可解散众议院）。","<b>评价</b>：适应资本主义发展需要、部分实现启蒙理想；局限——英国妇女长期无选举权、美国宪法一度承认黑人奴隶制合法。国家制度具有差异性和延续性。"]},{"color":"gold","title":"选必一3课·中国近代至当代政治制度的演变","site":"南京","era":"民国—当代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":3,"title":"中国近代至现代政治制度的演变"}],"points":["<b>南京临时政府</b>：1912年1月1日孙中山就任临时大总统（总统制共和制）；颁布<b>《中华民国临时约法》</b>——三权分立、责任内阁制，中国历史上第一部具有资产阶级共和国宪法性质的文件；局限「因人设法」，未能真正限制袁世凯。","<b>北洋政党政治</b>：1912年8月国民党成立并国会选举获胜；1913年<b>宋教仁案</b>→二次革命失败→袁世凯解散国民党与国会，政党政治名存实亡（经济、思想、阶级、政权、外因五重原因）；1915年袁世凯复辟帝制失败。","<b>南京国民政府</b>：1928年开始「训政」（实质是剥夺人民权利的一党专政，违背孙中山主权在民初衷）；1948年「宪政」建立总统府，终究崩溃。","<b>中共根据地制度探索</b>：1931年中华苏维埃共和国（瑞金，创建人民政权的尝试）；抗日根据地设边区政府、各级参议会、<b>「三三制」</b>原则（共产党员、非党左派进步分子、中间派各占三分之一）；解放区设行政区+《论人民民主专政》为新中国奠基。","<b>新中国政治制度</b>：1949年《共同纲领》临时宪法；1954年一届人大通过宪法，<b>人民代表大会制度</b>正式建立（根本政治制度）；1982年宪法进一步完善；<b>多党合作和政治协商制度</b>（1949确立，1956「长期共存、互相监督」）；民族区域自治、基层群众自治为基本政治制度。"]},{"color":"gold","title":"选必一4课·中国历代变法和改革","site":"西安","era":"古代—当代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":4,"title":"中国历代变法和改革"}],"points":["<b>商鞅变法</b>：废井田奖励耕织、废世卿世禄奖励军功、什伍连坐、建立县制；打击贵族特权，使秦国一跃成为政治军事强国，为秦统一霸业奠基。","<b>北魏孝文帝改革</b>：<b>均田制</b>（土地国有、按人口分配）、<b>三长制</b>（检查户口监督耕作，抑制豪强隐匿户口）、迁都洛阳与汉化措施，顺应民族交融潮流。","<b>王安石变法与张居正改革</b>：1069年王安石针对官僚机构、财政、军事变法富国强兵（初期见效，涉及面过广而失败）；张居正整顿吏治、清丈土地、改革税制（<b>一条鞭法</b>：赋役合并、一律征银，肯定货币在赋税征收中的主导地位）。","<b>近代改革</b>：戊戌变法(1898)在政治经济军事文教领域变法——起思想启蒙作用，失败证明资产阶级改良道路在半殖民地半封建的中国行不通；清末新政(1901起)客观上促进民族资本主义发展，但无法阻止革命爆发。","<b>新中国改革</b>：过渡时期土地改革与民主改革→确立社会主义基本制度；1956年《论十大关系》与中共八大为探索良好开端；1978年十一届三中全会作出改革开放历史性决策；2013年十八届三中全会提出完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化的全面深化改革总目标。"]},{"color":"gold","title":"选必一6课·西方的文官制度","site":"","era":"近代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":6,"title":"西方的文官制度"}],"points":["<b>背景</b>：中古后期「恩赐官爵制」；17-18世纪个人赡徇制（卖官鬻爵）与政党分肥制（腐败泛滥、降低行政效率）；工业革命后国家管理职能急剧扩展要求专业化管理；教育提高使平等参政愿望增强；<b>中国科举制的影响</b>。","<b>建立（英国最早）</b>：19世纪初设常务次官，官员分<b>政务官</b>（随内阁共进退）与<b>事务官</b>（文官，不受党派影响长期任职）；1855年建不受党派干涉的文官委员会实行考试；<b>1870年法令规定多数重要文官职位须公开竞争考试择优录取，文官制度最终确立</b>；1883年美国建立，二战后法德日等建立。","<b>特点</b>：公开考试、择优录取；<b>政治中立</b>（不得公开参与政治活动，忠实执行政务官政策）；职务常任、论功晋升。","<b>积极影响</b>：规范事务官选用管理，实现<b>政治和管理的分离</b>；保证政府工作稳定性持续性，提高国家治理水平；促进经济发展与教育文化事业；为世界其他国家提供借鉴。","<b>消极与本质</b>：易滋生官僚习气和僵化现象；文官膨胀加重财政负担、层次过多影响效率；本质是为资产阶级服务。"]},{"color":"gold","title":"选必一9课·近代西方的法律与教化","site":"","era":"近代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":9,"title":"近代西方的法律与教化"}],"points":["<b>渊源：罗马法</b>——前450年《十二铜表法》（习惯法→成文法，缓和平民与贵族矛盾）；罗马帝国时期公民法→万民法；6世纪查士丁尼<b>《罗马民法大全》</b>=古罗马法律最高成就、近代西方法律制度的渊源。","<b>发展</b>：中古时期日耳曼法（庄园法庭依据）、教会法；11世纪后罗马法研究传播运动（罗马法私法发达，适应商品经济需要）；在罗马法基础上形成<b>英美法系与大陆法系</b>。","<b>基本特征</b>：立法和司法独立、强调保障个人权利——国家权力层面坚持<b>权力制衡、三权分立</b>；法律内容上注重保护生命权、自由权和财产权；司法实践坚持<b>程序公正和无罪推定</b>，建立律师制度与陪审团制度。","<b>评价</b>：性质为资产阶级利益服务；局限——确认私有财产制度，财产多寡决定法律地位高低；黑人、原住民和妇女仍为完全公民权斗争。","<b>宗教伦理与教化</b>：中古基督教宣讲教义、开办学校、介入生老病死婚丧嫁娶，具有社会教化功能；宗教改革后新教主张<b>「因信称义」</b>（否定教会权威、解放人性）、提倡节俭和积极入世——适应原始积累时期新兴资产阶级的诉求，但仍束缚行为、排斥异端引发冲突。"]},{"color":"gold","title":"选必一12课·近代西方民族国家与国际法的发展","site":"","era":"16—20世纪","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":12,"title":"近代西方民族国家与国际法的发展"}],"points":["<b>专制王权国家</b>：15世纪前后封建割据削弱、中央集权加强；宗教改革强化世俗权力；英国1534年<b>《至尊法案》</b>（国王为教会首脑，摆脱罗马教廷）、法国路易十四时期王权顶峰；特征「国王即国家」。","<b>民族国家产生</b>（16-19世纪）：对民族语言的重视强化民族认同（英语进官方文件、法语敕令）；法国大革命与拿破仑战争促进民族意识觉醒；表现——个人对国家的忠诚超过对国王和宗教的忠诚，出现国旗、国歌和国家节日；民族国家成为欧洲政治的基础，启动现代国际关系的形成。","<b>国际法奠基</b>：1625年荷兰人格劳秀斯<b>《战争与和平法》</b>——确定国际法主体是主权国家，奠定国际法基础；1648年<b>《威斯特伐利亚和约》</b>结束三十年战争，确立国家领土、主权与独立原则，开创以国际会议和谈判解决争端的先例。","<b>外交制度</b>：17世纪欧洲国家派遣常驻外交使节，近代外交制度建立；1815年<b>维也纳体系</b>（大国协调、欧洲均势）使国际法应用范围扩大；局限——双重标准，最终引发一战。","<b>20世纪国际法</b>：一战后建国际联盟（「全体一致」原则难履责）、1928年《非战公约》（未真正实行）；二战后1945年<b>《联合国宪章》</b>——和平解决争端机制、安理会制裁权、「大国一致」原则，集体安全体制进一步完善；局限——大国为一己私利不经联合国授权制裁或发动战争。"]},{"color":"blue","title":"选必一15课·货币的使用与世界货币体系的形成","site":"","era":"古代—当代","cat":"经济生活","sourceType":"textbook","sources":[{"book":"选必一","lesson":15,"title":"货币的使用与世界货币体系的形成"},{"book":"刘勖雯抠书课","loc":"选必一第15课 考点切片1-11"}],"points":["<b>中国古代货币演进链</b>：先秦海贝（自然货币）→商朝铜铸币（人工货币）→春秋战国布币、刀币、圜钱多元→<b>秦统一为圆形方孔钱</b>→汉武帝铸五铢（铸币权收归中央）→唐开元通宝→<b>宋「交子」世界最早纸币</b>→元单一流通纸币「钞」（末年滥发致财政崩溃）→明清<b>白银货币化</b>（明中期起成基本支付手段，是商品经济发展需要并推动其进一步发展）。","<b>演进特点（抠书课考点切片）</b>：自然货币→人工货币；杂乱形状→规范形状（秦统一）；地方铸币→中央铸币（汉武帝）；文书重量→通宝元宝（唐开元通宝）；金属货币→纸币（宋交子）；铜铸币为主→白银为主要货币（明中期以后）。","<b>中国近代货币</b>：晚清铸银元、民国初以银元为法定货币；1935年国民政府<b>法币改革</b>（发行法币、禁银元流通、白银收归国有；背景1929-1933经济危机白银外流）——抗战和解放战争期间急速贬值彻底崩溃；1948年金圆券失败；1948年石家庄成立中国人民银行统一发行<b>人民币</b>，新中国成立后成为法定货币。","<b>世界货币体系三阶段</b>：<b>金本位制</b>(1816-1929)——英国率先制定法案，以英镑为中心、金币自由铸造流通，一战后瓦解、1929-1933危机后彻底崩溃；<b>布雷顿森林体系</b>(1944-1971)——「双挂钩一固定」（黄金-美元-各国货币固定汇率）+国际货币基金组织与世界银行，美国获得相当于黄金的地位为推行霸权提供条件，70年代初美国停止美元兑换黄金而瓦解；<b>牙买加体系</b>(1976-今)——固定汇率被浮动汇率取代，多元化国际储备，欧元、日元、人民币影响上升。"]},{"color":"gold","title":"选必一17课·中国古代的户籍制度与社会治理","site":"","era":"古代","cat":"政治制度","sourceType":"textbook","sources":[{"book":"选必一","lesson":17,"title":"中国古代的户籍制度与社会治理"}],"points":["<b>户籍演变主线</b>：战国秦献公「为户籍相伍」→秦分类登记（宗室籍、宦籍、市籍）→汉<b>「编户齐民」</b>（户为征派赋役单位，定期人口调查）→隋「大索貌阅」→唐三年一造→宋分主户客户（不抑兼并、以资产为主征税）→元诸色户计世袭→明职业定籍+<b>「黄册」</b>→清摊丁入亩、乾隆年间永停编审——户籍与赋役制度彻底隔断。","<b>基层组织</b>：县是最基层行政机构；秦汉乡里制（乡设三老掌教化、啬夫掌狱讼赋税、游徼捕盗，里有里正，外有亭）；唐以百户为里、五里为乡，城内设坊；明<b>里甲制</b>（110户为一里）。","<b>自我管理与监督机制</b>：秦汉什伍组织（五家为伍十家为什互相监督）→唐邻保制度→宋<b>保甲制</b>→明<b>十家牌法</b>（轮流收掌、每日按牌察看）→清保甲制取代里甲制（区划户籍与治安合一）。","<b>社会救济</b>：政府主导——汉朝<b>常平仓</b>（积谷备仓调节粮价）、隋唐官仓救大灾义仓防小灾；民间辅助——宋朝宗族设义田、义学、义宅、义冢，明清善堂善会等慈善组织兴起；特点：政府救济重点在救灾、核心保证粮食供应，社会力量侧重日常赈济。","<b>优抚</b>：尊老——秦汉赐高龄老人鸠杖、明初八十岁以上月给米肉；保障鳏寡孤独——唐养病坊、宋福田院、元众济院、明清养济院。"]},{"color":"purple","title":"选必三2课·中华文化的世界意义","site":"","era":"汉—近代","cat":"思想文化","sourceType":"textbook","sources":[{"book":"选必三","lesson":2,"title":"中华文化的世界意义"}],"points":["<b>吸收佛教（中华文化在交流中发展）</b>：两汉之际传入→魏晋南北朝同儒道融合→隋唐禅宗成主流、佛教完成<b>本土化</b>→宋明理学以儒为核兼容佛道。影响：诗词书法绘画注重境界表达；云冈、龙门、敦煌莫高窟为中华瑰宝；局限：因果轮回、消极避世。","<b>西学东渐</b>：明末利玛窦等传入天文地理数学新知，徐光启等主张会通中西；清初汤若望、南怀仁主持钦天监——但只在极少数知识分子中传播，未使中国社会发生根本变革；近代学器物（师夷长技）→学制度（维新、辛亥）→学思想（新文化运动民主科学、五四后马克思主义传播）层层深入。","<b>对亚洲的影响</b>：<b>汉字</b>传入朝鲜日本东南亚并衍生谚文、假名、喃字；3-5世纪<b>儒学</b>流行东亚东南亚、隋唐后成为官学；佛教经中国再传；制度——日本<b>大化改新</b>以唐制为蓝本，朝鲜政治制度基本模仿中国，越南教育体制移植中国（科举同制）。","<b>对欧洲的影响（中学西传）</b>：16-18世纪孔子思想与儒家经典传入引起欧洲上层和知识界热烈反响；<b>四大发明</b>外传；茶、丝绸、瓷器深受喜爱，中国式园林建筑成风尚。"]},{"color":"purple","title":"选必三3课·古代西亚、非洲文化","site":"","era":"古代","cat":"思想文化","sourceType":"textbook","sources":[{"book":"选必三","lesson":3,"title":"古代西亚、非洲文化"}],"points":["<b>古代西亚（最早进入文明的地区之一）</b>：苏美尔人<b>楔形文字</b>=迄今所知世界最早文字；<b>《吉尔伽美什》</b>=目前所知世界最早史诗；亚述王宫人首飞牛雕刻；波斯王宫装饰豪华体现专制帝国威严。","<b>《汉谟拉比法典》</b>：内容涉及个人道德、兵役劳役、租赁借贷债务与奴隶地位；反映古巴比伦王国政治社会经济多方面情况，是研究古代两河流域历史的重要资料。","<b>古代埃及</b>：象形文字；神话、诗歌、哲理故事；<b>金字塔</b>（法老陵墓）与神庙受宗教影响大；发明<b>世界最早的太阳历</b>；数学医学颇有建树；公元前3100年左右初步统一、绵延约3000年。","<b>阿拉伯文化（东西文化交流桥梁）</b>：文学「悬诗」、《天方夜谭》；伊本·穆萨《积分和方程计算法》把<b>代数学发展为独立学科</b>；白塔尼天文历表影响欧洲；伊本·西那《医典》为医学百科全书；<b>传播「阿拉伯数字」</b>（印度数字符号经阿拉伯人传入欧洲）。","<b>撒哈拉沙漠以南非洲</b>：呈现明显地区性特征——西非9世纪左右掌握铁器青铜冶炼、东非城市国家与阿拉伯和中国贸易、中南非保留黑人传统文化（<b>大津巴布韦遗址</b>）。"]},{"color":"purple","title":"选必三4课·欧洲文化的形成","site":"","era":"古代—中世纪","cat":"思想文化","sourceType":"textbook","sources":[{"book":"选必三","lesson":4,"title":"欧洲文化的形成"}],"points":["<b>古典希腊文化</b>：前5世纪至前4世纪上半叶「古典时代」；哲学——苏格拉底、柏拉图、亚里士多德「三大哲人」，力图以理性思维认识世界（人文精神）；文学——《荷马史诗》为西方文学创作源泉、悲喜剧杰出；雕塑建筑——《掷铁饼者》、帕特农神庙；史学——希罗多德《历史》开创叙事体、修昔底德《伯罗奔尼撒战争史》，<b>古希腊是欧洲史学的源头</b>。","<b>古罗马文化</b>：继承发展希腊文化；法律——前450年左右<b>《十二铜表法》</b>（第一部成文法，明文公示按律量刑，成为公民法基础）；文学卢克莱修、西塞罗、维吉尔；史学李维《罗马史》、塔西佗《编年史》；建筑万神殿、大竞技场；<b>儒略历</b>经修订成为世界通用公历。","<b>中古西欧基督教文化</b>：496年克洛维皈依、756年<b>丕平献土</b>建「教皇国」，形成<b>王权与教权并立的二元政治格局</b>；《圣经》与神学为文化载体、经院哲学（源自古希腊哲学思维方式）；骑士文学与市民文学；哥特式教堂。评价：受教会控制少有科学成就，但继承希腊罗马传统，为文艺复兴、宗教改革和科学革命奠基。","<b>拜占庭与俄罗斯文化（东正教）</b>：395年罗马帝国分裂、1054年基督教分裂；拜占庭继承希腊罗马文化并融汇西亚北非文化——<b>《罗马民法大全》</b>为标志性成就、圣索菲亚大教堂罗马式穹顶；俄罗斯10世纪中叶进入基督教文化圈，《伊戈尔远征记》、圆顶多塔教堂被视作东正教象征。"]},{"color":"purple","title":"选必三5课·南亚、东亚与美洲的文化","site":"","era":"古代","cat":"思想文化","sourceType":"textbook","sources":[{"book":"选必三","lesson":5,"title":"南亚、东亚与美洲的文化"}],"points":["<b>古代印度</b>：印章文字（早期文化代表）与<b>梵文</b>（最有代表性）；史诗<b>《摩诃婆罗多》《罗摩衍那》</b>；佛塔、石柱和石窟为佛教艺术代表；<b>发明包括「0」在内的十个数字符号</b>；公元前后文化开始传入东南亚，5世纪产生广泛影响。","<b>古代朝鲜</b>：前5世纪前后出现青铜器稍后有铁器；7世纪修建观测天象的<b>瞻星台</b>；12世纪<b>《三国史记》</b>为朝鲜半岛现存最早史书；儒学佛教道教从中国传入、典章制度受中国影响，半岛乐舞也传入中国宫廷（双向交流）。","<b>古代日本</b>：<b>神道教</b>（天皇自称太阳神后裔）、12世纪后武士阶层崛起形成<b>武士道</b>；诗歌集《万叶集》、小说《源氏物语》；借用汉字楷体笔画和草体创制<b>片假名和平假名</b>；法隆寺、大和绘与浮世绘。","<b>美洲印第安文化</b>：特点——<b>独立发展、与其他大陆几乎隔绝</b>；玛雅人、阿兹特克人和印加人在宗教上多神崇拜；16世纪西班牙殖民者入侵后遭大肆屠杀，独立发展的印第安文化毁灭殆尽。"]},{"color":"green","title":"选必三6课·古代人类的迁徙和区域文化的形成","site":"","era":"上古—魏晋","cat":"民族关系","sourceType":"textbook","sources":[{"book":"选必三","lesson":6,"title":"古代人类的迁徙和区域文化的形成"}],"points":["<b>印欧人迁徙</b>：起源于东欧平原，游牧民驯养马匹、制造<b>马拉战车</b>；前2千纪初起进入西起欧洲、东到印度的广大地区，历时数百年甚至上千年；凭借武力优势形成<b>赫梯人、波斯人、希腊人和雅利安人</b>。","<b>对早期区域文化的影响</b>：赫梯帝国（前17世纪建，鼎盛时多次与埃及争霸）；波斯帝国（前6世纪崛起，<b>历史上第一个地跨亚非欧三洲的大帝国</b>，将西亚北非文明区统一起来）；希腊人融合形成、希腊文明成为西方文明重要源头；雅利安人把马和铁带到印度，进入列国时代，<b>种姓制度和佛教</b>成为古代印度社会的重要符号。","<b>亚欧游牧民族大迁徙（前2世纪-公元2世纪）</b>：中国北方大月氏人西迁建<b>贵霜帝国</b>；欧洲日耳曼人不断南迁。","<b>3-6世纪新一轮迁徙</b>：中国北方匈奴、鲜卑、氐羌内迁形成<b>民族大交融</b>，部分北方人民南迁促进<b>江南开发</b>；欧洲日耳曼人灭亡西罗马帝国并建立国家；7世纪起阿拉伯人扩张建地跨三洲帝国。","<b>影响</b>：改变亚欧大陆从东到西的政治格局、一批新国家崛起；各区域文化在碰撞、交往和交融中发生变化，各民族吸收其他文化促进本民族文化发展。"]},{"color":"blue","title":"选必三7课·近代殖民活动和人口的跨地域转移","site":"","era":"近代","cat":"世界史","sourceType":"textbook","sources":[{"book":"选必三","lesson":7,"title":"近代殖民活动和人口的跨地域转移"}],"points":["<b>美洲族群变化</b>：1492年哥伦布到达美洲后——殖民扩张屠杀奴役印第安人+天花等传染病致其大量死亡；16世纪起<b>黑奴贸易</b>弥补劳动力不足（深刻改变非洲人口结构、影响社会发展）；印第安人锐减、欧洲人和非洲黑人激增，<b>混血人种</b>逐渐成为美洲大陆主要居民。","<b>新文化认同</b>：来自不同地方的族群在美洲共同生活形成新的文化认同，发展出<b>欧洲文化主导、融合多种文化因素</b>的新美洲文化；北美白人占多数（美国建印第安人保留地），拉美混血人种为最大族群。","<b>大洋洲人口结构的替代性变化</b>：英国三步殖民——18世纪中后期流放罪犯→19世纪建立牧场→1851年发现金矿采矿业兴起；原住民遭驱赶屠杀锐减，19世纪中叶白人成为主要居民，<b>欧洲文化成为当地文化主流</b>。","<b>华工与开发</b>：原因——19世纪初黑奴贸易受限制（启蒙运动影响、奴隶反抗），清政府被迫允许列强招募华工，东南沿海穷苦百姓被诱骗绑架；贡献——美国加利福尼亚金矿和<b>中央太平洋铁路</b>工地的主要劳动力，到1858年澳华工超4万。","<b>影响</b>：在各地形成<b>唐人街</b>，保留和传播中华文化；促进美洲和大洋洲经济、文化的发展。"]},{"color":"blue","title":"选必三8课·现代社会的移民和多元文化","site":"","era":"现代—当代","cat":"世界史","sourceType":"textbook","sources":[{"book":"选必三","lesson":8,"title":"现代社会的移民和多元文化"}],"points":["<b>劳动力全球流动</b>：经济全球化下国际分工深化、全球劳动力市场逐渐形成；趋势由发展中国家（地区）向发达国家（地区）流动。","<b>结构变化</b>：20世纪50-70年代移民多在制造业和公共服务业从事体力劳动；<b>80年代起「知识精英」移民</b>——跨国公司国际业务中发挥重要作用、发展中国家留学生留发达国家工作；由劳动力密集型向知识密集型转变。","<b>难民问题</b>：因战争地区冲突、宗教部族矛盾、自然灾害、经济恶化被迫离国；二战前主要产生于欧洲（纳粹迫害的犹太难民），二战后主要在中东、非洲和东南亚；<b>1950年联合国难民署</b>成立、1951年《关于难民地位的公约》、1966年议定书扩大适用范围、2001年起每年6月20日为「世界难民日」。","<b>移民社会多元文化</b>：居民由不同文化传统的民族组成，具有多元文化并存、互相交融的特质，形成多元一体的移民文化。","<b>代表国家</b>：美国——形成以欧洲文化为主流的移民文化，民族和文化多样性带来创新活力，也存在不同民族间的文化认同问题；新加坡——华裔（中国南方各省）为主、马来族和印度裔，马来语、华语、英语、泰米尔语均为官方语言，多元文化和谐共处。"]},{"color":"cyan","title":"选必三10课·近代以来的世界贸易与文化交流的扩展","site":"","era":"近代—当代","cat":"中外交流","sourceType":"textbook","sources":[{"book":"选必三","lesson":10,"title":"近代以来的世界贸易与文化交流的扩展"}],"points":["<b>全球贸易网初步形成</b>（新航路开辟后至工业革命前）：咖啡、烟草、可可等进入欧洲市场；<b>股份公司</b>出现和发展（荷兰东印度公司、英国东印度公司）；以欧洲为中心的世界市场初步形成。","<b>最终形成</b>（两次工业革命期间）：形成西欧北美生产出口制成品、其余国家生产出口初级产品的国际分工和贸易格局；1870年到一战前世界贸易额增长近2.6倍。","<b>曲折与突飞猛进</b>：两次世界大战、1929-1933年经济危机、冷战阻碍贸易；1947年《关税与贸易总协定》推动发展；中国改革开放、冷战结束和<b>1995年世界贸易组织成立</b>后世界贸易突飞猛进。","<b>茶文化的国际化</b>：中国饮茶风俗蕴含东方哲学与美学；16世纪后广泛传播——俄国上流社会以中国茶具为珍贵摆设、中俄形成<b>「万里茶道」</b>、日本形成「日本茶道」、英国形成「下午茶」。","<b>服饰与其他</b>：中国服装元素融入法国18世纪服装设计，20世纪初法国设计师「孔子」大袍系列奠定西方女装流行基调；明治维新后西服在日本流行；<b>中山装</b>兼具中西服装特点；钟表约16世纪中期经<b>澳门</b>传入中国内地；20世纪电影、音乐、动漫等文化产品广销世界各地。"]},{"color":"red","title":"选必三11课·古代战争与地域文化的演变","site":"","era":"古代","cat":"世界史","sourceType":"textbook","sources":[{"book":"选必三","lesson":11,"title":"古代战争与地域文化的演变"}],"points":["<b>亚历山大东征</b>（前334-前323）：十年征战灭亡波斯帝国，征服从小亚细亚到印度河流域广大地区；破坏性——严重破坏被征服地区、打断固有文化发展进程；积极性——客观上促进民族融合与东西方文化交流。","<b>「希腊化时代」</b>：从亚历山大远征到罗马最终征服托勒密埃及之间大约300年；亚历山大以希腊文化为主导融合埃及和西亚文化（自称法老之子、以波斯帝国正统继承人自居、鼓励马其顿人与波斯人通婚）；去世后帝国分裂为<b>托勒密埃及、塞琉古王国和马其顿王国</b>，统称「希腊化世界」。","<b>蒙古西征</b>：13世纪初蒙古汗国崛起；给被征服地区带来严重破坏，但<b>客观上推动东西方交流</b>——欧洲传教士受教皇和法国国王派遣出使漠北、约1275年马可·波罗来华（《马可·波罗行纪》展示富庶东方）、列班·扫马访问欧洲。","<b>引发民族迁徙</b>：西征的蒙古军队由东向西迁徙并与当地居民融合；「色目人」由西向东迁徙融入汉族和蒙古族；亚欧内陆民族分布改变、一些地区文化面貌改变。"]},{"color":"red","title":"选必三12课·近代战争与西方文化的扩张","site":"","era":"17—19世纪","cat":"世界史","sourceType":"textbook","sources":[{"book":"选必三","lesson":12,"title":"近代战争与西方文化的扩张"}],"points":["<b>美国文化</b>：独立战争前多种文化融合（种族血统宗教多源性、美式英语、地方自治勤俭务实）；1775-1783年独立战争直接推动<b>美利坚民族与美利坚文化的形成</b>；1787年宪法——第一个以启蒙思想家理论为指导建立的联邦制共和国，权力制衡成为政治文化组成部分；文化符号自由女神；局限：种植园经济与奴隶制违背主流文化。","<b>拉丁美洲文化</b>：独立前种族融合形成等级分明的「混血社会」、西葡文化为主体、天主教为主要宗教、文化符号拉丁舞；独立后——1804年海地独立拉开序幕，玻利瓦尔、圣马丁领导建立15个共和国；颁布宪法取消奴隶贸易与制，但<b>考迪罗</b>（军事独裁）独裁权力成为政治文化特征之一，种族歧视仍存在。","<b>拿破仑战争与欧洲文化重构</b>：革命性——废除封建贵族特权、推行<b>《拿破仑法典》</b>、传播启蒙思想；侵略性——掠夺财富摊派兵役引起反抗；战后<b>民主、独立、自由、法治</b>越来越成为欧洲普遍诉求。","<b>各国响应</b>：俄国「十二月党人」起义(1825)传播革命主张；波兰华沙起义(1830)推动民族解放斗争；德意志1848年革命要求统一与宪法，为1871年德意志统一奠基。","<b>欧洲殖民者的文化侵略</b>：输出民主、自由、人权等价值观及基督教，改造甚至消灭当地文化、淡化民族意识；被侵略民族不同程度接受外来文化，但也努力保护传统文化，使自身文化呈现新的多样性。"]},{"color":"red","title":"选必三13课·现代战争与不同文化的碰撞和交流","site":"","era":"20世纪","cat":"世界史","sourceType":"textbook","sources":[{"book":"选必三","lesson":13,"title":"现代战争与不同文化的碰撞和交流"}],"points":["<b>一战与民族民主意识觉醒</b>：一战客观上将自由、民主与民族独立思想传播到欧洲西亚北非；四大帝国解体、十月革命建立第一个社会主义国家；<b>民族自决原则</b>成为殖民地人民斗争的武器。","<b>表现</b>：中国——先进知识分子接受马列主义、中国共产党成立并领导中国革命；印度——甘地非暴力不合作持续、尼赫鲁提出完全独立目标；非洲——1918-1922年埃及华夫脱运动；拉美——桑地诺抗美、卡德纳斯改革。形成<b>20世纪第一次民族民主运动高潮，世界殖民体系开始解体</b>。","<b>二战与世界殖民体系瓦解</b>：二战致命打击殖民主义，从政治理论上确立民族自决与废除殖民主义的正义性；亚非拉经济发展与万隆会议、不结盟运动；朝鲜独立、中国收复台湾、印巴分治、英帝国迅速解体；1962年《埃维昂协议》承认阿尔及利亚独立；<b>1990年纳米比亚独立——世界殖民体系最终瓦解</b>。","<b>新兴民族国家的文化发展</b>：特点——当地民族文化与西方文化相结合的新文化。"]},{"color":"cyan","title":"周年专题·1927关键年份","site":"南昌","era":"民国·1927","cat":"近代变革","sourceType":"textbook","sources":[{"book":"1927 1947 1956 1992 关键年份专题","loc":"1927年（中国+苏联+日本+拉美）"}],"points":["<b>大革命由盛转衰</b>：3月毛泽东发表《湖南农民运动考察报告》、上海第三次工人武装起义胜利；<b>4月12日四一二反革命政变</b>（蒋介石，上海）大肆捕杀共产党人与革命群众；4月28日李大钊就义；4.27-5.9中共五大（选出第一个中央监察委员会）；<b>7月15日七一五反革命政变</b>（汪精卫武汉「分共」）——国共第一次合作彻底破裂、国民大革命失败。","<b>南昌起义</b>（8月1日，周恩来、贺龙、叶挺、朱德、刘伯承）：打响<b>武装反抗国民党反动派第一枪</b>；中共独立领导武装斗争、创建人民军队的开端（8月1日建军节来源）。","<b>八七会议</b>（8月7日汉口）：确定土地革命和武装反抗国民党总方针；毛泽东提出「政权是由枪杆子中取得」；纠正陈独秀右倾错误——大革命失败转向土地革命兴起的转折点。","<b>开辟革命新道路</b>：9月9日秋收起义（湘赣边界）→9月19日文家市决策放弃攻打长沙转向农村→三湾改编确立党对军队绝对领导（支部建在连上）→10月创建<b>井冈山革命根据地</b>（第一个农村革命根据地），农村包围城市、武装夺取政权道路正式实践。","<b>世界同期</b>：苏联联共（布）十五大正式确立农业集体化方针（保障工业化但长期损害农业）；日本东方会议（田中义一）制定《对华政策纲要》确立分离满蒙方针，会后出现《田中奏折》；拉美桑地诺反美游击战争开始（1927年起），被称为「自由人的将军」。"]},{"color":"cyan","title":"周年专题·1947关键年份","site":"延安","era":"民国·1947","cat":"近代变革","sourceType":"textbook","sources":[{"book":"1927 1947 1956 1992 关键年份专题","loc":"1947年（中国史+冷战+民族解放）"}],"points":["<b>战略防御</b>：2月底国共谈判彻底破裂；3月国民党重点进攻陕北、山东解放区，中共中央主动撤出延安转战陕北（青化砭、沙家店等胜利拖住敌军主力）；5月中旬<b>孟良崮战役</b>全歼整编74师，粉碎对山东的重点进攻。","<b>第二条战线</b>：5月1日<b>内蒙古自治政府</b>成立（我国第一个省级少数民族自治政权）；5月20日<b>五二〇运动</b>（国统区反饥饿、反内战、反迫害学生爱国运动）——国民党陷入全民包围。","<b>战略进攻</b>：6月30日<b>刘邓大军强渡黄河、千里跃进大别山</b>——揭开人民解放军战略进攻的序幕，战争从解放区引向国统区，解放战争转折点；8月起刘邓、陈谢、陈粟三路大军经略中原。","<b>土地与口号</b>：10月10日颁布<b>《中国土地法大纲》</b>（废除封建剥削土地制度、实行耕者有其田，解放区土改大规模开展、农民踊跃参军支前）；解放军总部发表宣言，口号「打倒蒋介石，解放全中国」；12月杨家沟会议毛泽东提出<b>十大军事原则</b>。","<b>世界（冷战+民族解放）</b>：3月12日<b>杜鲁门主义</b>出台（冷战正式开始的标志，美国冷战的政治宣言）；6月5日<b>马歇尔计划</b>（欧洲复兴计划——稳定资本主义、遏制苏联，苏联东欧拒绝参加）；8月15日印巴分治独立（蒙巴顿方案，殖民体系在南亚瓦解）；9月共产党和工人党情报局成立（苏联牵头的对抗组织）。"]},{"color":"gold","title":"周年专题·1956关键年份","site":"京师","era":"新中国·1956","cat":"新中国","sourceType":"textbook","sources":[{"book":"1927 1947 1956 1992 关键年份专题","loc":"1956年（中国+世界）"}],"points":["<b>三大改造基本完成</b>（年底，农业、手工业、资本主义工商业）：生产资料私有制转变为<b>社会主义公有制</b>，社会主义基本制度在我国建立起来——中国历史上<b>最深刻的社会变革</b>，我国从此进入社会主义初级阶段。","<b>中共八大</b>（9月，北京）：正确分析国内主要矛盾（先进工业国的要求同落后农业国的现实之间的矛盾；人民对经济文化迅速发展的需要同当前不能满足人民需要的状况之间的矛盾）；主要任务——集中力量把我国尽快从落后农业国变为先进工业国；<b>探索我国社会主义建设道路的良好开端</b>。","<b>双百方针</b>：提出「百花齐放、百家争鸣」方针（文艺科学领域）。","<b>世界同期</b>：苏共二十大（赫鲁晓夫作秘密报告批判斯大林，冲击斯大林模式，社会主义阵营开始分化、引发东欧思想动荡）；赫鲁晓夫改革开启（重点农业，但没有突破斯大林模式）；埃及收回苏伊士运河主权，爆发<b>第二次中东战争</b>。","<b>背诵口诀</b>：「56改造完成制度立，中共八大好开端；苏共批斯，苏伊士战」。"]},{"color":"gold","title":"周年专题·1992关键年份","site":"深圳","era":"新中国·1992","cat":"新中国","sourceType":"textbook","sources":[{"book":"1927 1947 1956 1992 关键年份专题","loc":"1992年（中国+世界）"}],"points":["<b>邓小平南方谈话</b>（1-2月）：核心——社会主义本质；<b>计划和市场都是经济手段</b>；三个有利于；发展才是硬道理。意义——解放思想，打破「姓资姓社」争论，为十四大奠定思想基础。","<b>中共十四大</b>（10月）：明确我国经济体制改革的目标是<b>建立社会主义市场经济体制</b>——改革开放和现代化建设进入新阶段。","<b>九二共识</b>：海峡两岸达成「九二共识」（海峡两岸同属一个中国，共同努力谋求国家统一）。","<b>世界同期</b>：1991年底苏联解体（延伸理解：1992冷战格局彻底落地瓦解），两极格局结束，世界朝着多极化方向发展；<b>《北美自由贸易协定》</b>签署（美、加、墨，1994年正式成立北美自贸区）区域集团化加速；欧盟一体化推进、亚太经合组织（APEC）影响力扩大，经济全球化加速。","<b>周年提示</b>：2027考前恰逢1992+35、1927+100周年热点年（1927-1947-1956-1992四锚点连成「革命-转折-制度-改革」主线）。"]}];
const $=id=>document.getElementById(id);
const NS='http://www.w3.org/2000/svg';
function el(t,a){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
/* V16.2：把江山时序的 [["后汉书",["卷87","卷88"]]] 格式化为《后汉书》卷87、卷88 */
function fmtSrc(src){return (src||[]).map(([b,vs])=>`《${b}》${(vs||[]).join('、')}`).join('；');}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
const MK=['A','B','C','D'];
const state={era:Math.min(Math.max(+store('ht_era')||0,0),JS.eras.length-1),timer:null,speed:+store('ht_speed')||2.2,
 zoom:4.97,pan:{x:-2203,y:735},fav:new Set(JSON.parse(store('ht_fav')||'[]')),
 done:new Set(JSON.parse(store('ht_done')||'[]')),
 stageFilter:'全部',journeyId:null,kopen:new Set(),
 kfilter:'全部',kbook:'全部',kview:store('ht_kview')||'card',kfocus:null};

/* 统一舆图：全球等距圆柱投影（360°→1520px；90°N→y40；中国与世界同图同坐标系） */
const PPD=1520/360;
/* 放大上限：16→32（V15.7）。高倍下矢量边界/标注仍锐利，地形底图自动淡出避免马赛克。 */
const MAX_ZOOM=32;
function proj(lng,lat){return [(lng+180)*PPD,40+(90-lat)*PPD];}
function P(ring){return ring.map(c=>proj(c[0],c[1]).map(v=>Math.round(v*100)/100).join(',')).join(' ');}
function D(seg){return 'M'+seg.map(c=>proj(c[0],c[1]).map(v=>Math.round(v*100)/100).join(',')).join('L');}
function ringCenter(ring){let x=0,y=0;ring.forEach(c=>{const p=proj(c[0],c[1]);x+=p[0];y+=p[1];});return [x/ring.length,y/ring.length];}
function bigRing(paths){let best=null;paths.forEach(p=>{if(p[0]&&(!best||p[0].length>best.length))best=p[0];});return best;}
/* V16.19 完全复刻江山：地图内标注一律去底板（labelPlaque 弃用）。
   江山做法 = 纸色描边晕（paint-order:stroke，CSS 定义颜色、fixTextStroke() 注入屏幕恒定宽度）
   + 衬线字体，无矩形/无模糊层——观感与江山一致，且少一层滤镜/矩形更省合成。 */
/* 环 → SVG path：直段 + 顶点 Q 贝塞尔圆角（借江山时序 smoothRingToSvgPath，GPL 已授权照搬）。
   阈值按屏幕像素恒定换算（u=1/(zoom*k)）：低倍时数据已密、边缘短于阈值不圆润；
   放大后边缘变长、圆角自动接管——任何缩放档都是柔和手绘曲线，无锯齿尖刺 */
function smoothPath(ring){
  if(!ring||ring.length<3)return '';
  const u=1/(state.zoom*svgK());
  let n=ring.length;
  if(n>3&&ring[0][0]===ring[n-1][0]&&ring[0][1]===ring[n-1][1])n--;
  if(n<3)return '';
  const pts=new Array(n);
  for(let i=0;i<n;i++){const p=proj(ring[i][0],ring[i][1]);pts[i]=[p[0],p[1]];}
  const sx=new Array(n),sy=new Array(n),ex=new Array(n),ey=new Array(n),cv=new Uint8Array(n);
  const MIN=0.6*u,CUT=4.2*u;
  for(let i=0;i<n;i++){
    const p0=pts[i],p1=pts[(i+1)%n];
    const dx=p1[0]-p0[0],dy=p1[1]-p0[1];
    const len=Math.hypot(dx,dy);
    if(len>=MIN){
      const t=Math.min(0.28,CUT/len);
      sx[i]=p0[0]+dx*t;sy[i]=p0[1]+dy*t;
      ex[i]=p1[0]-dx*t;ey[i]=p1[1]-dy*t;
      cv[i]=1;
    }else{sx[i]=p0[0];sy[i]=p0[1];ex[i]=p1[0];ey[i]=p1[1];}
  }
  let out='M'+sx[0].toFixed(2)+' '+sy[0].toFixed(2);
  for(let i=0;i<n;i++){
    const next=(i+1)%n;
    if(cv[i])out+='L'+ex[i].toFixed(2)+' '+ey[i].toFixed(2);
    if(cv[i]&&cv[next])out+='Q'+pts[next][0].toFixed(2)+' '+pts[next][1].toFixed(2)+' '+sx[next].toFixed(2)+' '+sy[next].toFixed(2);
    else out+='L'+sx[next].toFixed(2)+' '+sy[next].toFixed(2);
  }
  return out+'Z';
}
/* ===== V16.8：照搬江山时序 app.js::_buildRegionBoundaryPath 的边界去重算法 =====
   行政区划边界只画「被两个及以上区域共享」的边，且每条边只画一次（seenEdges）。
   这样得到干净的内部界线（无重复描边、无白缝），而不是给每个区域填色+描边。 */
let _regBoundaryCache={key:null,d:''};
function regionBoundaryPath(regions){
  if(!regions||!regions.length)return '';
  // 缓存键：区域数组引用 + 缩放（smoothPath 依赖 zoom，但这里用直线段不依赖，故只需数组引用）
  if(_regBoundaryCache.key===regions)return _regBoundaryCache.d;
  const ptKey=p=>p[0].toFixed(2)+','+p[1].toFixed(2);
  const edgeKey=(a,b)=>{const k1=ptKey(a),k2=ptKey(b);return k1<k2?k1+'|'+k2:k2+'|'+k1;};
  // ① 统计每条边出现次数（共享边 >=2）
  const counts=new Map();
  const allRings=[];
  regions.forEach(r=>(r.paths||[]).forEach(pp=>{
    const ring=pp[0];if(!ring||ring.length<2)return;
    allRings.push(ring);
    for(let i=0;i<ring.length-1;i++){
      const k=edgeKey(ring[i],ring[i+1]);
      counts.set(k,(counts.get(k)||0)+1);
    }
  }));
  // ② 只保留共享边，投影成直线段；连续边连写（M…L…L），断开处抬笔
  const seen=new Set();
  let d='',penX=NaN,penY=NaN;
  allRings.forEach(ring=>{
    for(let i=0;i<ring.length-1;i++){
      const p1=ring[i],p2=ring[i+1],k=edgeKey(p1,p2);
      if((counts.get(k)||0)<2||seen.has(k)){penX=NaN;penY=NaN;continue;}
      seen.add(k);
      const a=proj(p1[0],p1[1]),b=proj(p2[0],p2[1]);
      const x1=a[0],y1=a[1],x2=b[0],y2=b[1];
      if(Math.hypot(x2-x1,y2-y1)<0.05)continue;
      if(x1!==penX||y1!==penY)d+='M'+x1.toFixed(1)+' '+y1.toFixed(1);
      d+='L'+x2.toFixed(1)+' '+y2.toFixed(1);
      penX=x2;penY=y2;
    }
  });
  _regBoundaryCache={key:regions,d};
  return d;
}
/* V16.18：rbInt/rbOut 路径串为构建期无损 delta 编码（M 绝对 .1f；d±dx*10±dy*10 为
   0.1 单位整数增量，每个数带显式 +/- 号）。解码还原为绝对 M/L 路径，坐标零损失；
   按相位对象缓存，renderMap 重复调用零开销。 */
function rbDec(s){
  if(!s)return '';
  let x=0,y=0,o='',m;
  const re=/M(-?[\d.]+) (-?[\d.]+)|d([+-]\d+)([+-]\d+)/g;
  while((m=re.exec(s))){
    if(m[1]!=null){x=+m[1];y=+m[2];o+='M'+m[1]+' '+m[2];}
    else{x+=(+m[3])/10;y+=(+m[4])/10;o+='L'+x.toFixed(1)+' '+y.toFixed(1);}
  }
  return o;
}
/* V16.19：mixHex 已随 landWash 弃用删除（疆域填色改为数据逐政权 tint） */
/* 缩放反比缩放：屏幕上线宽/字号恒定 */
function sw(w){return (w/state.zoom).toFixed(2);}
/* V14.4 字体统一+放大可读性：所有地图标注统一乘 1.18 系数（屏幕恒定值 9.5→11、11→13、14→16.5），
   高 DPI 屏更易读；fz 单点改动保证全图字号比例一致、不再出现个别标注忽大忽小。 */
/* V16.21 文字清晰度：设屏幕字号下限。旧版 fz 在高倍下把字缩到 0.8-2.4 viewBox 单位
   （屏幕仅 4-9px），中文在 2px 渲染后再被 CSS scale 放大→发虚。改为取 max(原值, 最小屏幕像素)，
   让字始终以 ≥9px 渲染，放大后锐利；字号上限不设，保留朝代主字等比放大。 */
function fz(w){return (Math.max(w*1.18,13.7)/state.zoom).toFixed(2);}
let _lblPts=[],_lblU=1;
let _mapTexts=[];   /* V16.1：缓存主图文字节点，缩放时同步改屏幕恒定描边 */
function lblReset(){_lblPts=[];_lblU=1/(state.zoom*svgK());}
/* V16.1：去重半径按「屏幕像素」恒定，而非随 zoom 放大的 viewBox 单位。
   旧式 G=g*zoom 在 32× 下等价于上百经度，导致山河/政区/锚点标注几乎全被吃掉；
   改为 g px 后，高倍只按当前视口内实际距离避让，地形纹理与地名可同时看清。 */
function lbl(x,y,g){const G=g*_lblU;return !_lblPts.some(p=>Math.abs(p[0]-x)<G&&Math.abs(p[1]-y)<G)&&(_lblPts.push([x,y]),true);}
function isOn(k){const b=document.querySelector(`[data-layer="${k}"]`);return !b||b.classList.contains('on');}
/* 静态水系（casing 衬底借江山时序技法） */
function riverSvg(){
  let h='';
  (JS.rivers||[]).forEach(r=>{
    const w=r.rank===1?2.8:1.8;
    r.segs.forEach(sg=>{h+=`<path d="${D(sg)}" fill="none" stroke="rgba(246,239,225,.55)" stroke-width="${sw(w+1.6)}" stroke-linecap="round" stroke-linejoin="round"/>`;});
    r.segs.forEach(sg=>{h+=`<path class="river-path" fill="none" stroke-width="${sw(w)}" d="${D(sg)}"/>`;});
  });
  return h;
}
function lakeSvg(era){
  let h='';
  (JS.lakes||[]).forEach(lk=>{
    if(lk.appear&&era.to<lk.appear)return;
    if(lk.gone&&era.from>=lk.gone)return;
    lk.paths.forEach(p=>{h+=`<path class="lake-poly" d="${smoothPath(p[0])}" stroke-width="${sw(.7)}"/>`;});
  });
  return h;
}
/* V16.19 完全复刻江山政区填色（app.js _renderPolitiesAndPrefectures + style.css .polity-shape）：
   ① 每政权用数据自带 tint（江山原版逐政权低饱和色板），不再整朝一个 tint 大红块；
   ② fill/stroke 同色（消拼缝），透明度/描边照 .polity-shape(terrain-active)：main .25/.62/1.3、
      rival .23/.58/1.15、protectorate .17/.64/1.1(dash 5,3)；
   ③ 邻境标签两级：短名大政权（如 匈奴/吐蕃）用 .polity-caption.neighbor（serif 14px #5a2d18），
      部族区域用 .neighbor-caption（sans 8px 灰）；一律无底板。
   现代朝（1948 底形参照）：照江山 PRC —— province fill rgba(158,42,43,.11)，仅作定位参照。 */
function politySvg(polities,tint){
  let h='';
  (polities||[]).forEach(p=>{
    /* V14.5 核心修复：域外政权(neighbor)不再画几何（晕圈/填充）。
       中国版(江山时序)与世界版(historical-basemaps)对苏联、蒙古、日本等域外政权**重复绘制**，
       两套数据源边界不重合 → 用户所见的"中国版原有边界与世界版重合产生的不美观双线"。
       统一由世界版(wshapes)负责这些区域的几何与填色，本层仅保留名称标注。 */
    if(p.role==='neighbor'){
      const best=bigRing(p.paths);
      if(best&&best.length>6){
        const [cx,cy]=ringCenter(best);
        if(lbl(cx,cy,26)){
          const cn=esc(p.name);
          /* 江山两级邻境标注：≤3 字政权名（匈奴/月氏/吐蕃…）用 .polity-caption.neighbor
             大号深褐 serif，部族区域（泰人诸部/通古斯诸部…）用 .neighbor-caption 小号灰 sans */
          if(p.name&&p.name.length<=3){
            h+=`<text class="polity-label nb-cap" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" font-size="${fz(11.9)}">${cn}</text>`;
          }else{
            h+=`<text class="nb-label" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" font-size="${fz(6.8)}">${cn}</text>`;
          }
        }
      }
      return;
    }
    const _meEra=JS.eras[state.era];
    const _refOnly=!!(_meEra&&_meEra.modern&&p.role==='main');
    /* V16.7：参考江山时序 app.js（_renderPolitiesAndPrefectures）——
       同一政权所有子路径合并为单个 <path>，fill 与 stroke 同色（纯色，不用渐变）。
       这同时解决两件事：① 同政权不再因渐变/分块出现深浅不一；
       ② 描边与填充同色，子路径之间的接缝被同色描边填掉，不再露底成缝。 */
    let _d='';
    p.paths.forEach(pp=>{const d=smoothPath(pp[0]);if(d)_d+=d;});
    if(!_d)return;
    /* V16.19：现代朝 main 照江山 [data-dynasty="prc"] .province-shape（fill rgba(158,42,43,.11)
       朱砂极淡 + 参照虚线保留语义）；历史朝一律用数据 tint（江山原色板）。 */
    const fill=_refOnly?'#9e2a2b':(p.tint||tint);
    const op=_refOnly?.11:(p.role==='main'?.25:.23);
    const sop=_refOnly?.5:(p.role==='main'?.62:.58);
    const swd=_refOnly?sw(1.2):sw(p.role==='main'?1.3:1.15);
    const dash=_refOnly?` stroke-dasharray="${sw(7)},${sw(5)}"`:(p.role==='protectorate'?` stroke-dasharray="${sw(5)},${sw(3)}"`:'');
    /* V16.9：data-r 必须与地图标注文字一致——现代朝标「中华人民共和国」，
       若仍写原始 p.name（中华民国），鼠标悬停提示会显示「民国」（用户报的 bug）。 */
    const _disp=(_meEra&&_meEra.modern&&p.role==='main')?'中华人民共和国':p.name;
    h+=`<path class="polity-shape" data-r="${esc(_disp)}" d="${_d}" fill="${fill}" fill-opacity="${op}" stroke="${fill}" stroke-opacity="${sop}" stroke-width="${swd}" stroke-linejoin="round"${dash}/>`;
    const best=bigRing(p.paths);
    if(best&&best.length>6){
      const [cx,cy]=ringCenter(best);
      if(lbl(cx,cy,26)){
        /* V16.4：现代朝底形是 1948 参照，不得把其政权名（中华民国）标成现代政权；
           现代朝统一标「中华人民共和国」并注明疆域参照，避免史实错配。 */
        const _me=JS.eras[state.era];
        const _raw=(_me&&_me.modern&&p.role==='main')?'中华人民共和国':p.name;
        const cn=esc(_raw);
        /* V16.19：字号照江山 .polity-caption（main 19px / rival 15px / protectorate 12px 屏幕值，
           fz() 换算=值/1.18）；无底板，纸色晕由 CSS+fixTextStroke 提供 */
        const sz=fz(p.role==='main'?16.1:(p.role==='rival'?12.7:10.2));
        h+=`<text class="polity-label" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" font-size="${sz}">${cn}</text>`;
      }
    }
  });
  return h;
}
/* 工程通道（长城/直道/丝路/运河/海上航路）：按朝代年代区间显隐 */
function corridorSvg(era){
  let h='';
  (JS.corridors||[]).forEach(c=>{
    if(c.from>era.to||era.from>c.to)return;
    let base='',over='',col='#6b5a44';
    const dsh=(a,b)=>`stroke-dasharray="${sw(a)},${sw(b)}"`;
    /* V16.19：线色照江山 corridor-line/corridor-caption（wall 墨褐、canal #12485c、sea #1d4266） */
    if(c.kind==='wall'){col='#4a341c';base=`stroke="${col}" stroke-width="${sw(2.6)}"`;over=`stroke="#f4ecd8" stroke-width="${sw(1.3)}" ${dsh(3,7)}`;}
    else if(c.kind==='canal'){col='#12485c';base=`stroke="${col}" stroke-width="${sw(2.2)}"`;over=`stroke="#f4ecd8" stroke-width="${sw(.9)}" ${dsh(10,5)}`;}
    else if(c.kind==='sea'){col='#1d4266';base=`stroke="${col}" stroke-width="${sw(1.8)}" ${dsh(2,4)}`;}
    else{col='#4a341c';base=`stroke="${col}" stroke-width="${sw(2)}" ${dsh(10,5)}`;}
    /* 丝绸之路（陆上3条+海上1条）按用户要求为静态线，不播放蚂蚁流动动画；
       其余通道（运河/郑和航线等）保留流动效果。 */
    const isSilk=/^silk/.test(c.k||'')||c.k==='sea_silk'||/丝绸之路/.test(c.n||'');
    const flow=(c.kind==='wall'||isSilk)?'':' cor-flow';
    c.segs.forEach(sg=>{h+=`<path class="cor-line${flow}" d="${D(sg)}" fill="none" ${base} opacity=".8" stroke-linejoin="round"/>`;if(over)h+=`<path d="${D(sg)}" fill="none" ${over} opacity=".9"/>`;});
    const mid=c.segs[0][Math.floor(c.segs[0].length/2)];
    const [mx,my]=proj(mid[0],mid[1]);
    const lblTxt=c.n.replace(/（[^）]*）/g,'');
    if(state.zoom>=1.6&&lbl(mx,my,28))h+=`<text class="cor-label" x="${mx.toFixed(0)}" y="${(my-4/state.zoom).toFixed(0)}" font-size="${fz(7.5)}" fill="${col}">${esc(lblTxt)}</text>`;
  });
  return h;
}
/* 世界史内容（锚点/航路）：按"当前朝代年代区间"自动显隐——朝代驱动的中外对照 */
function worldSvg(era){
  if(!isOn('world'))return '';
  const act=WLD.eras.map((w,i)=>({w,i})).filter(x=>x.w.f<=era.to&&x.w.t>=era.from).map(x=>x.i);
  if(!act.length)return '';
  let h='';
  if(state.zoom<2.4)(WLD.routes||[]).forEach(r=>{
    if(!act.includes(r.e))return;
    const col=r.k==='wall'?'#9e2a2b':(r.k==='land'?'#a67c1a':'#3f6a8f');
    const dash=r.k==='wall'?[4,5]:(r.k==='land'?[10,5]:[8,4]);
    const d='M'+r.pts.map(c=>proj(c[0],c[1]).map(v=>v.toFixed(1)).join(',')).join('L');
    /* 丝绸之路（陆上/海上）静态显示，不做蚂蚁流动动画 */
    const silk=/丝绸之路/.test(r.n||'');
    h+=`<path class="wroute${(r.k==='wall'||silk)?'':' flow'}" d="${d}" stroke="${col}" stroke-width="${sw(1.7)}" stroke-dasharray="${sw(dash[0])},${sw(dash[1])}"/>`;
    const [lx,ly]=proj(r.pts[0][0],r.pts[0][1]);
    if(lbl(lx,ly,22))h+=`<text class="wa-label" x="${lx.toFixed(1)}" y="${(ly-4/state.zoom).toFixed(1)}" font-size="${fz(9.5)}" fill="${col}">${esc(r.n)}</text>`;
  });
  (WLD.anchors||[]).forEach((a,i)=>{
    if(!act.includes(a.e))return;
    const [x,y]=proj(a.c[0],a.c[1]);
    if(x<10||x>1510||y<10||y>830)return;
    /* V13：世界锚点升级为都城式钻点+细环（借江山时序 cap-ring 技法，对齐中国城池观感）。
       核心文明发源地加呼吸光环，避免 100 个锚点全动画造成视觉噪音。 */
    const major=/两河|尼罗|印度河|黄河|长江|罗马|雅典|长安|洛阳|耶路撒冷|麦加|君士坦丁堡|巴比伦|孟菲斯/.test(a.n);
    h+=`<g class="wa-dot" data-w="${i}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">`
      +(major?`<circle class="${state.zoom>=2.5?'cap-breath':'cap-breath-s'}" r="${sw(9)}" fill="none" stroke="#9e2a2b" stroke-width="${sw(.9)}"/>`:'')
      +`<circle r="${sw(5.6)}" fill="rgba(247,241,224,.9)" stroke="#9e2a2b" stroke-width="${sw(1)}"/>`
      +`<polygon class="cap-core" points="0,-${sw(3)} ${sw(3)},0 0,${sw(3)} -${sw(3)},0" fill="#9e2a2b" stroke="#f4ecd8" stroke-width="${sw(.7)}"/></g>`;
    if(lbl(x,y,30))h+=`<text class="wa-label" x="${(x+6/state.zoom).toFixed(1)}" y="${(y+2/state.zoom).toFixed(1)}" font-size="${fz(10)}">${esc(a.n)}</text>`;
  });
  return h;
}
/* 主渲染：底图→地形→水系→政权→政区→通道→残影→世界内容→山河→城池→装饰
   keep=true 时保留城池/锚点弹卡与高亮（缩放/图层开关触发的重绘不收卡） */
function renderMap(keep){
  const era=JS.eras[state.era];if(!era)return;
  /* V16.22：记录本帧几何所用的 zoom。fz()/sw() 把字号、圆点半径、线宽按 render 时的 zoom
     固化进 SVG 属性；CSS transform 在缩放快速路径中会先用新 zoom 放大旧几何，若不在结束时
     重建，字/点/线就会停留在旧 zoom 尺寸被 scale 放大→巨大模糊（用户照片现象）。
     finishView 用此值判断是否需要同步重建。 */
  _geomZoom=state.zoom;
  const shape=phaseFor(era,state.snap);   // V10.5：当前相位几何
  const svg=$('map');
  const W=1520,H=840;
  const sitePts=[];                   // 本帧已画城点（供大事图钉避让）
  lblReset();
  if(!keep){
    $('siteCard').classList.remove('show');
    document.querySelectorAll('#map svg .site-dot.active')?.forEach(n=>n.classList.remove('active'));
  }
  /* V13.2：把视图变换内联进新建的 <svg>，使其一插入 DOM 就带正确 transform，
     杜绝"innerHTML 替换 → applyView 补变换"之间可能的合成层空窗帧（缩放后拖时间轴时表现为疆域瞬移/错位）。 */
  const _vk=svgK();
  const _vt=`translate(${(state.pan.x*_vk).toFixed(1)}px,${(state.pan.y*_vk).toFixed(1)}px) scale(${state.zoom})`;
  let h=`<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}" style="transform:${_vt}">`;
  /* V14.2：世界政区镂空从"固定矩形"改为"当前相位中国疆域几何 mask"（借江山时序 clipPath 技法）。
     固定矩形在民国/清等疆域收缩时暴露直边空洞（截图问题）；改用疆域本身做 evenodd 差集，
     世界政区边界自然贴合中国疆域，不再有笔直切割线。 */
  let _ownPaths='';
  const addOwn=(r)=>{(r.paths||[]).forEach(pp=>{const ring=pp[0]||pp;if(ring&&ring.length>2){
    _ownPaths+='M'+ring.map(c=>proj(c[0],c[1]).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';}});};
  /* 只用 polities（政权边界互斥不重叠）；regions 行政区划与 polities 重叠，
     若加入会在 evenodd 下偶数次抵消→中国内部错误露出世界政区色块（深紫脏块）。 */
  (shape.polities||[]).filter(p=>p.role!=='neighbor').forEach(addOwn);
  /* V16.19（历史说明，V16.20 已回退）海/陆色照江山 :root：--water-fill #d6e0de（灰绿海）、陆地纸色 #efe8da 系。
     landWash（整朝 tint 渐变）与 lblSoft（底板 blur）随 labelPlaque 一并弃用。
     V16.20：海色回退 V16.18 暖纸色（用户反馈不喜欢灰绿海）——cSea 三停 #f6f0e1/#f0e9d5/#e8e0c8、
     drawBase 海面 #f2ebd8（world.webp 展平基色与此联动，见 _precompute_world_q60.py）；其余江山配色保留。 */
  h+=`<defs><linearGradient id="cSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f0e1"/><stop offset=".52" stop-color="#f0e9d5"/><stop offset="1" stop-color="#e8e0c8"/></linearGradient>
  <pattern id="cWave" width="48" height="16" patternUnits="userSpaceOnUse"><path d="M0,8 q8,-5 16,0 t16,0 t16,0" fill="none" stroke="#7d97a8" stroke-width=".85" opacity=".05"/></pattern>
  <linearGradient id="wLandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe9db"/><stop offset="1" stop-color="#e4dbc8"/></linearGradient>
  <clipPath id="wclip"><path d="M0,0 H${W} V${H} H0 Z ${_ownPaths}" clip-rule="evenodd"/></clipPath></defs>`;
  /* 底图开启时海面纸色交给 canvas 铺底（否则不透明矩形会盖住地形纹理） */
  h+=`<rect width="${W}" height="${H}" fill="url(#cSea)" fill-opacity="${(isOn('base')&&JS.worldBase)?0:1}"/>`;
  h+=wlandSvg();
  /* V15.11：地形底图已移出 SVG，改由 #baseCanvas 视口采样绘制（见 drawBase）。
     高倍保留纹理且不卡；此处不再输出 <image>。 */
  /* 世界政区层（V11）：historical-basemaps 权威边界 40 相位，随中国时间轴年份联动取最近权威相；
     教材相关政权中文名+专属色，其余中性色；边界套 smoothPath（与中国疆域同款平滑）；
     中国细节矩形经 clipPath 镂空（中国由江山图层负责，避免双源边界打架）。 */
  if(isOn('wshapes')&&JS.wpol){
    const morph=worldPolitiesMorph(currentAxisYear());
    const wpol=morph.list;
    if(wpol&&wpol.length){
      h+='<g clip-path="url(#wclip)">';
      /* V14.9 移动端精简：小屏只画「中文政权（教材相关）+ 面积较大的英文政权」，
         减少 DOM 节点与描边开销，手机上重绘更快。桌面端保持全部。 */
      const _mobile=innerWidth<=820;
      const render=wpol.filter(p=>!_mobile||/[一-龥]/.test(p.cn||'')||(p.a||0)>=18);
      render.forEach(p=>{
        if(!p.rings||!p.rings.length)return;
        const cn=!!(p.cn&&/[一-龥]/.test(p.cn));
        /* V14.4：降低世界政区填充浓度，让底图地形主导视觉，避免大面积纯色块与中国区域形成硬边界 */
        const base=cn?.34:.22, alpha=p.alpha==null?1:p.alpha;
        if(alpha<.04)return;
        /* V14.9 性能：同一政权的所有环合并为单个 <path>（多子路径 M…Z）。
           数据里环的透明度 a 全为 null（实测 7076/7076），样式一致，合并后视觉无损，
           DOM 节点数大幅下降 → 重绘更快、手机更流畅。 */
        let _d='';
        p.rings.forEach(({r})=>{const d=smoothPath(r);if(d)_d+=d;});
        if(!_d)return;
        h+=`<path class="wshape" data-cn="${esc(p.cn)}" d="${_d}" fill="${p.tint}" fill-opacity="${(base*alpha).toFixed(3)}" stroke="rgba(74,58,42,${((cn?.34:.22)*alpha).toFixed(3)})" stroke-width="${sw(cn?.68:.45)}" stroke-linejoin="round"/>`;
      });
      h+='</g>';
      // 标签在 clipPath 组外渲染：避免滤镜+裁剪叠加导致底板发黑
      // V14.6：标注避让间距 120→150，缓解密集区（东南亚/中国周边）标注重叠
      const minD=150/(state.zoom*svgK());const placed=[];
      wpol.forEach(p=>{
        /* V14.5：未映射的英文政权不再显示标签（746 种多为澳洲原住民部落/美洲考古文化，硬译会失真）。
           只显示有中文名的政权，消除中英混排，地图标注全中文统一。 */
        if(!p.cn||!/[一-龥]/.test(p.cn))return;
        if((p.alpha!=null&&p.alpha<.5)||p.a<12||!p.rings||!p.rings.length)return;
        const big=p.rings.reduce((x,y)=>y.r.length>x.r.length?y:x).r;
        // ringCenter 内部已 proj()，此处须传经纬度环（旧版二次投影导致标注永不显示）
        const c=ringCenter(big);
        if(c[0]<15||c[0]>W-15||c[1]<45||c[1]>H-10)return;
        if(placed.some(q=>Math.abs(q[0]-c[0])<minD&&Math.abs(q[1]-c[1])<minD))return;
        placed.push(c);
        const fz0=fz(11.5);
        h+=`<text class="wshape-label" x="${c[0].toFixed(1)}" y="${c[1].toFixed(1)}" text-anchor="middle" font-size="${fz0}">${esc(p.cn)}</text>`;
      });
    }
  }
  h+=`<rect width="${W}" height="${H}" fill="url(#cWave)"/>`;
  /* V16.19：经纬网调淡至 .17（江山无经纬网，保留功能但退到纸墨背景层）
     V16.27：33 条 <line> 合并为 1 条多子路径 <path>，视觉完全相同、节点数 -32，
     降低切朝代/拖动时浏览器重组负担。 */
  let _grid='';
  for(let lng=-180;lng<=180;lng+=20){const x=proj(lng,0)[0];_grid+=`M${x.toFixed(1)},0 L${x.toFixed(1)},${H} `;}
  for(let lat=-40;lat<=90;lat+=10){const y=proj(0,lat)[1];if(y<0||y>H)continue;_grid+=`M0,${y.toFixed(1)} L${W},${y.toFixed(1)} `;}
  h+=`<path d="${_grid}" fill="none" stroke="rgba(122,104,80,.17)" stroke-width="${sw(.42)}" stroke-dasharray="${sw(2)},${sw(7)}" pointer-events="none"/>`;
  if(isOn('water'))h+=riverSvg()+lakeSvg(era);
  if(isOn('polities'))h+=politySvg(shape.polities,era.tint);
  if(isOn('regions')){
    const near=state.zoom>=2.4;
    /* V16.8：照搬江山时序 .region-shape-casing + .region-shape ——
       行政区不再各自填色（那会让同政权深浅不一、且盖住地形），改为只画「共享边界线」：
       底层浅纸色粗线（casing）衬托 + 上层深色虚线，分区清晰又美观，且地形透出。 */
    /* V16.18：江山时序省界分两条路径数据——interior（省际内部边）+ outer（贴国界/海岸
       的边缘边，app.js _buildProvinceBoundaryPaths tiles.push({interior,outer,combined})，
       渲染顺序 casing→interior→outer）。此前只有一条 rb（贴界边被 nearPolityBorder
       丢弃）→ 省界永远接不到国界/海岸线。现构建期 _precompute_rb.py 产出 rbInt/rbOut：
       ① casing 画 rbInt+rbOut 拼接 ② interior 画 rbInt（深红虚线）③ outer 画 rbOut
       （中红实线）。rbInt/rbOut 缺失时回退旧 shape.rb || regionBoundaryPath()。 */
    const _ri=shape.rbInt||'', _ro=shape.rbOut||'';
    /* V16.18：delta 串解码（按相位缓存） */
    let _riD='',_roD='';
    if(_ri||_ro){
      if(!shape._rbD)shape._rbD={i:rbDec(_ri),o:rbDec(_ro)};
      _riD=shape._rbD.i;_roD=shape._rbD.o;
    }
    /* V16.19 逐字节校准江山 style.css 三层边界——历史朝用 .province-boundary-* 默认组：
       casing rgba(250,245,234,.58)/2.1、interior #847766/0.94/dash 5.2 1.8、outer #85796a/0.98
       （butt/bevel/non-scaling，宽高倍不放大——江山 vector-effect 恒定屏幕宽）；
       现代朝用 [data-dynasty="prc"] 组：casing rgba(250,244,232,.72)/2.85、
       interior #732b1b/1.42/dash 7 3、outer #a43535/1.85。V16.18 的 zk 高倍放大系数删除。 */
    const _prc=!!era.modern;
    const casing=_prc?'rgba(250,244,232,.72)':'rgba(250,245,234,.58)';
    const interior=_prc?'#732b1b':'#847766';
    const outer=_prc?'#a43535':'#85796a';
    const wC=_prc?2.85:2.1, wI=_prc?1.42:0.94, wO=_prc?1.85:0.98;
    const dashI=_prc?` stroke-dasharray="${sw(7)},${sw(3)}"`:` stroke-dasharray="${sw(5.2)},${sw(1.8)}"`;
    const rbCasing=(d,w)=>h+=`<path class="region-shape-casing" d="${d}" fill="none" stroke="${casing}" stroke-width="${sw(w)}" stroke-linecap="butt" stroke-linejoin="bevel" pointer-events="none"/>`;
    const rbInterior=(d,w)=>h+=`<path class="region-shape" d="${d}" fill="none" stroke="${interior}" stroke-width="${sw(w)}"${dashI} stroke-linecap="butt" stroke-linejoin="bevel" pointer-events="none"/>`;
    const rbOuter=(d,w)=>h+=`<path class="region-shape-outer" d="${d}" fill="none" stroke="${outer}" stroke-width="${sw(w)}" stroke-linecap="butt" stroke-linejoin="bevel" pointer-events="none"/>`;
    if(_ri||_ro){
      rbCasing(_riD+_roD,wC);
      rbInterior(_riD,wI);
      rbOuter(_roD,wO);
    }else{
      /* 回退：无 rbInt/rbOut 相位照旧单层画法（同一条 d 描三层），保证任何相位不空 */
      const _rbd=shape.rb||regionBoundaryPath(shape.regions);
      if(_rbd){
        rbCasing(_rbd,wC);
        rbInterior(_rbd,wI);
        rbOuter(_rbd,wO);
      }
    }
    if(near)(shape.regions||[]).slice(0,16).forEach(r=>{
      const best=bigRing(r.paths);
      if(best&&best.length>6){
        const [cx,cy]=ringCenter(best);
        /* V16.18：现代朝省名照江山 caption 做法 strip 行政区后缀（app.js _buildModernProvinces）；
           V16.19：历史朝郡名同样 strip（…）类别后缀（江山 region-caption 只标名）；
           字号照江山 .province-caption 9.2px / .region-caption 9px（屏幕值 ÷1.18），
           现代用 sans .prov-label、历史用 serif .region-label，均无底板。 */
        const nm=_prc
          ?(String(r.name||'').replace(/(省|市|壮族自治区|回族自治区|维吾尔自治区|自治区|特别行政区)$/,'')||r.name)
          :(String(r.name||'').replace(/（[^）]*）/,'')||r.name);
        if(lbl(cx,cy,24))h+=`<text class="${_prc?'prov-label':'region-label'}" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" font-size="${fz(7.8)}">${esc(nm)}</text>`;
      }
    });
  }
  if(isOn('corridors'))h+=corridorSvg(era);
  if(state.era>0&&isOn('ghost')){
    const pe=JS.eras[state.era-1];
    const gs=phaseFor(pe).polities.filter(p=>p.role==='main');
    const src=gs.length?gs:(pe.regions||[]);
    src.forEach(r=>{(r.paths||[]).forEach(p=>{h+=`<path d="${smoothPath(p[0])}" fill="none" stroke="#9e2a2b" stroke-width="${sw(1.3)}" stroke-dasharray="${sw(5)},${sw(4)}" opacity=".35"/>`;});});
  }
  h+=worldSvg(era);
  if(isOn('landmarks')&&JS.landmarks){
    /* V16.19：山河标注照江山 hydro-label——水系深蓝墨（trunk rgba(14,68,98,.95)/river
       rgba(22,78,110,.88)/lake rgba(18,74,106,.92)）、山岭赭墨 rgba(96,70,40,.82)、
       沙漠同系；字号 trunk 7.6/river 6.4/lake 6.2/range 7.2/desert 9（屏幕值 ÷1.18 取近似），
       水系斜体、山岭/沙漠宽字距。 */
    const KC={range:'#604628',desert:'#604624',river:'#164e6e',lake:'#124a6a',trunk:'#0e4462',sea:'#1d4266'};
    const near=state.zoom>=2.4;
    JS.landmarks.forEach(l=>{
      const [x,y]=proj(l.c[0],l.c[1]);
      if(x<10||x>W-10||y<14||y>H-14)return;
      if(!near&&l.k==='trunk')return;
      if(!lbl(x,y,15))return;
      const fs=l.k==='sea'?7.8:(l.k==='trunk'?6.5:(l.k==='desert'?7.6:(l.k==='range'?6.1:5.4)));
      const st=l.k==='sea'?' font-style="italic" letter-spacing="3"'
        :(l.k==='river'||l.k==='trunk')?' font-style="italic" letter-spacing=".9"'
        :l.k==='range'?' letter-spacing="3.2"'
        :l.k==='desert'?' letter-spacing="6.5"':'';
      h+=`<text class="landmark" x="${x.toFixed(0)}" y="${y.toFixed(0)}" fill="${KC[l.k]||'#604628'}" font-size="${fz(fs)}"${st} transform="rotate(${l.r||0},${x.toFixed(0)},${y.toFixed(0)})">${esc(l.n)}</text>`;
    });
  }
  if(isOn('sites')&&JS.settlements){
    let n=0;const near=state.zoom>=2.4;
    for(const [name,s] of Object.entries(JS.settlements)){
      const inEra=(s.eras||[]).some(e=>e.k===era.key);
      if(!inEra)continue;
      /* V16.24 视觉优化：全球/低倍视野只保留都城钻点，隐藏普通城池红点。
         旧版 70 个红点全挤在中国一小块区域→红色团块、脏乱；远看只需看都城轮廓，
         放大到 zoom≥2.4 才显示全部城池（近看细节）。同时把计数改为只对实际画出的点计。 */
      if(!near&&!s.capital)continue;
      const [x,y]=proj(s.lng,s.lat);
      if(x<6||x>W-6||y<6||y>H-6)continue;
      if(n++>=70)break;
      sitePts.push([x,y]);
      if(s.capital){
        /* 都城：菱形钻点 + 呼吸光环 + 朱砂细环（借江山时序 cap-ring/cap-breath-ring）。
           V16.20：仅 zoom≥2.5 挂呼吸动画类；全图/低倍静态低晕（修全图频闪）。 */
        h+=`<g class="site-dot" data-site="${esc(name)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">`
          +`<circle class="${state.zoom>=2.5?'cap-breath':'cap-breath-s'}" r="${sw(10)}" fill="none" stroke="#9e2a2b" stroke-width="${sw(1)}"/>`
          +`<circle r="${sw(6.2)}" fill="none" stroke="#9e2a2b" stroke-opacity=".55" stroke-width="${sw(1)}"/>`
          +`<polygon class="cap-core" points="0,-${sw(3.5)} ${sw(3.5)},0 0,${sw(3.5)} -${sw(3.5)},0" fill="#9e2a2b" stroke="#f4ecd8" stroke-width="${sw(.9)}"/></g>`;
      }else{
        /* V16.25：普通城池点 3.6→3.0、描边 1.2→1，降低红点视觉重量，给地名让位。 */
        h+=`<circle class="site-dot" data-site="${esc(name)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sw(3)}" fill="#9e2a2b" stroke="#f4ecd8" stroke-width="${sw(1)}"/>`;
      }
      if(s.capital){
        /* V16.19：城名去底板（江山 .settlement-node.is-capital .name：serif 700 9.8px #72190b
           晕 2.5px）；文字整体仍可点（江山"点城名=打开沿革"） */
        h+=`<g class="site-tag" data-site="${esc(name)}" style="cursor:pointer">`
          +`<text class="site-label" x="${(x+7/state.zoom).toFixed(1)}" y="${(y+3/state.zoom).toFixed(1)}" font-size="${fz(8.3)}">${esc(name)}</text></g>`;
      }
    }
  }
  /* 大事里程碑图钉（借江山时序 ev-pin：细环+菱形钻点，悬停气泡，按朝代年代区间显隐）。
     ⚠️ V16.1 起全局 lbl() 已改为屏幕像素间距，但图钉仍需额外避让城池点
     （图钉后画会盖住城点，点击被截走），故保留独立 34px 检查：
     依次尝试偏移位，全部撞城点则舍弃该图钉（事件仍在侧栏可查） */
  if(isOn('events')&&JS.milestones){
    let n=0;const placed=[];const u2=1/(state.zoom*svgK());
    const minD=34*u2,nearR=17*u2;
    const offs=[[0,0],[16*u2,-16*u2],[-16*u2,-16*u2],[16*u2,16*u2],[-16*u2,16*u2],[30*u2,0],[-30*u2,0]];
    for(let i=0;i<JS.milestones.length&&n<90;i++){
      let m=JS.milestones[i];
      if(m.y<shape.f||m.y>shape.t)continue;   // 相位年份区间（拖动时间轴时随相位变化）
      const [px,py]=proj(m.c[0],m.c[1]);
      if(px<12||px>W-12||py<12||py>H-12)continue;
      let ox=null,oy=null;
      for(const o of offs){
        const cx2=px+o[0],cy2=py+o[1];
        if(cx2<12||cx2>W-12||cy2<12||cy2>H-12)continue;
        if(sitePts.some(p=>Math.abs(p[0]-cx2)<nearR&&Math.abs(p[1]-cy2)<nearR))continue;
        if(placed.some(p=>Math.abs(p[0]-cx2)<minD&&Math.abs(p[1]-cy2)<minD))continue;
        ox=cx2;oy=cy2;break;
      }
      if(ox===null)continue;
      placed.push([ox,oy]);n++;
      h+=`<g class="ms-pin" data-ms="${i}" transform="translate(${ox.toFixed(1)},${oy.toFixed(1)})">`
        +`<circle r="${sw(6.8)}" fill="rgba(247,241,224,.92)" stroke="#9e2a2b" stroke-width="${sw(.9)}"/>`
        +`<polygon points="0,-${sw(3.1)} ${sw(3.1)},0 0,${sw(3.1)} -${sw(3.1)},0" fill="#9e2a2b"/></g>`;
    }
  }
  /* 视口锚定装饰：指北针与朝代印章（缩放平移下位置/大小恒定） */
  const vx=-state.pan.x/state.zoom, vy=-state.pan.y/state.zoom, isz=1/state.zoom;
  h+=`<g transform="translate(${(vx+W*isz-46*isz).toFixed(1)},${(vy+64*isz).toFixed(1)}) scale(${isz.toFixed(3)})" opacity=".85"><circle r="17" fill="#f4ecd8" fill-opacity=".8" stroke="#a2906e" stroke-width="1"/><path d="M0,-13 L3.6,0 L0,13 L-3.6,0 Z" fill="#9e2a2b"/><path d="M0,-13 L3.6,0 L0,13 L-3.6,0 Z" fill="#6b5a44" opacity=".4" transform="rotate(180)"/><circle r="1.8" fill="#f4ecd8"/><text y="31" text-anchor="middle" font-size="11" fill="#6b5a44">北</text></g>`;
  /* 版本标识：帮助用户确认加载的是最新版（避免浏览器缓存看到旧固定矩形镂空）。 */
  h+=`<g transform="translate(${(vx+W*isz-46*isz).toFixed(1)},${(vy+108*isz).toFixed(1)}) scale(${isz.toFixed(3)})" opacity=".7" pointer-events="none"><text text-anchor="middle" font-size="10" fill="#9e2a2b" font-family="Songti SC,SimSun,serif">Demo 1 · V16.56</text></g>`;
  const sealN=era.name||'';
  if(sealN){
    const swd=Math.max(2,sealN.length)*13+16;
    h+=`<g transform="translate(${(vx+30*isz).toFixed(1)},${(vy+H*isz-56*isz).toFixed(1)}) scale(${isz.toFixed(3)}) rotate(-2)" opacity=".92" pointer-events="none"><rect x="0" y="-13" width="${swd}" height="26" rx="4" fill="#9e2a2b"/><text x="${swd/2}" y="4.5" text-anchor="middle" font-size="13" fill="#f4ecd8" letter-spacing="1">${esc(sealN)}</text></g>`;
  }
  /* V16.4：现代朝无疆域几何——地图底形仅作定位参照，加水印明示，杜绝误读为现代疆界 */
  if(era.modern){
    const mx=760,my=118;
    h+=`<g transform="translate(${mx},${my})" pointer-events="none" opacity=".75">`
      +`<rect x="-156" y="-17" width="312" height="34" rx="5" fill="#f4ecd8" stroke="#9e2a2b" stroke-opacity=".5"/>`
      +`<text x="0" y="5" text-anchor="middle" font-size="14" fill="#9e2a2b" font-family="Songti SC,SimSun,serif">1949+ 疆域图未覆盖 · 底形仅作定位参照</text></g>`;
  }
  /* V15.6 行迹走独立叠加层：主图重建不影响路线，动画只重绘薄层（不闪、不掉帧） */
  renderOverlay();
  h+='</svg>';
  /* V16.31：innerHTML 会清掉 #map 里的位图 canvas，先摘下、重建后再挂回，
     否则 _cibCanvas 变成游离节点 → SVG 隐藏时无位图可显示 = 空白。 */
  const _keepCib=_cibCanvas&&_cibCanvas.parentNode===svg?_cibCanvas:null;
  if(_keepCib)_keepCib.remove();
  svg.innerHTML=h;
  if(_keepCib)svg.appendChild(_keepCib);
  _mapTexts=Array.from(svg.querySelectorAll('text'));   /* V16.1：高倍描边修正用 */
  _cibReset();   /* V16.31：SVG 已重建，旧位图对应旧几何，必须作废 */
  if(state.zoom>=_CIB_MIN_ZOOM)_cibBuild();   /* 高倍下立即预生成新位图 */
  applyView();
  svg.querySelectorAll('.site-dot').forEach(n=>{
    /* 悬停放大由 JS 驱动（CSS :hover 在 SVG 重建后可能卡死不回位），离开必回原尺寸；
       圆点走 style.r（屏幕恒定 16px），都城菱形钻点走 transform scale */
    const grow=()=>{if(n.tagName==='g'){const c=n.querySelector('.cap-core');if(c)c.style.transform='scale(1.35)';}
                    else n.style.r=(8/(state.zoom*svgK())).toFixed(2);};
    const shrink=()=>{if(n.tagName==='g'){const c=n.querySelector('.cap-core');if(c)c.style.transform='';}
                      else n.style.r='';};
    n.addEventListener('mouseenter',grow);
    n.addEventListener('mouseleave',shrink);
    n.addEventListener('click',()=>showSite(n.dataset.site));
  });
  svg.querySelectorAll('.ms-pin').forEach(n=>{
    const m=JS.milestones[+n.dataset.ms];
    n.addEventListener('mouseenter',ev=>tip(`<b>${m.y<0?'前'+(-m.y):m.y}年</b>　${esc(m.t)}${m.site?'<br><span style="opacity:.75">📍 '+esc(m.site)+'</span>':''}${m.src?'<br><span style="opacity:.75">📖 '+esc(fmtSrc(m.src))+'</span>':''}`,ev));
    n.addEventListener('mouseleave',hideTip);
    n.addEventListener('click',()=>showEventCard(m));
  });
  svg.querySelectorAll('.wshape').forEach(n=>{
    const yr=WPOL_YR==null?'':(WPOL_YR<0?'公元前'+(-WPOL_YR):WPOL_YR+'年')+' · ';
    const info=(WLD.polityInfo||{})[n.dataset.cn];
    n.addEventListener('mouseenter',ev=>tip(`<b>${esc(n.dataset.cn)}</b><br><span style="opacity:.75">${yr}${era.name} · 世界政区据 historical-basemaps</span>${info?'<br><span style="opacity:.9;color:#e8c48a">▸ 点击查看政权简介</span>':''}`,ev));
    n.addEventListener('mouseleave',hideTip);
    /* V14.9 世界史内容：点击政权查看简介（存续/特点/对华关联） */
    if(info)n.addEventListener('click',ev=>{ev.stopPropagation();showPolityCard(n.dataset.cn,info);});
  });
  svg.querySelectorAll('.site-tag').forEach(n=>{
    /* 点城名=打开沿革（借江山时序）；悬停城名联动放大城点 */
    n.addEventListener('click',()=>showSite(n.dataset.site));
    const dot=svg.querySelector(`.site-dot[data-site="${CSS.escape(n.dataset.site)}"]`);
    if(dot){
      const grow=()=>{if(dot.tagName==='g'){const c=dot.querySelector('.cap-core');if(c)c.style.transform='scale(1.35)';}
                      else dot.style.r=(8/(state.zoom*svgK())).toFixed(2);};
      const shrink=()=>{if(dot.tagName==='g'){const c=dot.querySelector('.cap-core');if(c)c.style.transform='';}
                        else dot.style.r='';};
      n.addEventListener('mouseenter',grow);
      n.addEventListener('mouseleave',shrink);
    }
  });
  if(state.activeSite){const d=svg.querySelector(`.site-dot[data-site="${CSS.escape(state.activeSite)}"]`);if(d)d.classList.add('active');}
  svg.querySelectorAll('.wa-dot').forEach(n=>{
    n.addEventListener('click',()=>showAnchor(+n.dataset.w));
    const core=n.querySelector('.cap-core');
    n.addEventListener('mouseenter',ev=>{if(core)core.style.transform='scale(1.4)';
      const a=WLD.anchors[+n.dataset.w];tip(`<b>${esc(a.n)}</b><br>${esc(a.d)}`,ev);});
    n.addEventListener('mouseleave',()=>{if(core)core.style.transform='';});
  });
  /* V16.9：现代朝 hover 明确标注底形参照，避免「中华人民共和国」让人误读为现代疆界 */
  svg.querySelectorAll('.polity-shape').forEach(n=>n.addEventListener('mouseenter',ev=>tip(
    `<b>${esc(n.dataset.r||'')}</b><br>${esc(era.name)} · ${era.snapFrom||era.from}—${era.snapTo||era.to}`
    +(era.modern?'<br><span style="color:var(--cinnabar)">底形为历史参照，疆域图未覆盖现代</span>':'')
    ,ev)));
  svg.addEventListener('mousemove',moveTip);
  svg.addEventListener('mouseleave',hideTip);
}
/* 取城点的 viewBox 坐标：兼容 <circle cx/cy> 与 V13 <g transform="translate(x,y)"> 两种形态。
   V13 把都城改为菱形钻点 <g> 后，原代码读 cx 得 null→0，缩放校准失效，故统一由此函数取坐标。 */
function siteVB(dot){
  if(!dot)return null;
  const cx=dot.getAttribute('cx'),cy=dot.getAttribute('cy');
  if(cx!=null&&cy!=null)return [+cx,+cy];
  const t=dot.getAttribute('transform')||'';
  const m=/translate\(\s*([-\d.]+)[ ,]+([-\d.]+)/.exec(t);
  return m?[+m[1],+m[2]]:null;
}
/* 取景自校准 v2：全实测。先以两城池屏幕距离/理论距离之比校正 zoom，
   再实测 pan→位置的响应比率，把基准城池精确居中。对一切变换实现细节免疫。 */
function calibrateView(){
  try{
    const dot=document.querySelector('#map svg .site-dot');
    if(!dot)return;
    const vb=siteVB(dot);
    const mb=document.querySelector('.mapbox').getBoundingClientRect();
    const target=[mb.x+mb.width/2,mb.y+mb.height/2];
    const rect=()=>dot.getBoundingClientRect();
    // 1) 实测 pan 响应比率
    const r0=rect();
    state.pan.x+=10;applyView();
    const rx=rect().x-r0.x;
    state.pan.x-=10;applyView();
    state.pan.y+=10;applyView();
    const ry=rect().y-r0.y;
    state.pan.y-=10;applyView();
    if(Math.abs(rx)<1||Math.abs(ry)<1)return;
    // 2) 平移修正：把基准点精确放到画布中心
    const r1=rect();
    state.pan.x+=(target[0]-(r1.x+r1.width/2))/rx*10;
    state.pan.y+=(target[1]-(r1.y+r1.height/2))/ry*10;
    clampPan();applyView();
    // 3) 缩放校正：以两城池实测屏幕距离/理论距离
    const ds=[...document.querySelectorAll('#map svg .site-dot')];
    if(ds.length>=2){
      const A=ds[0].getBoundingClientRect(),B=ds[1].getBoundingClientRect();
      const a=siteVB(ds[0]),b=siteVB(ds[1]);
      if(!a||!b)return;
      const gDist=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const mDist=Math.hypot(B.x-A.x,B.y-A.y);
      if(gDist>2&&mDist>1){
        const PPD_target=state.zoom*PPD;
        const sf=(gDist*PPD_target)/mDist;
        if(sf>0.6&&sf<1.6){
          state.zoom*=sf;
          // 缩放后重新居中（绕画布中心缩放，中心不动，仅复核一次）
          const r2=rect();
          state.pan.x+=(target[0]-(r2.x+r2.width/2))/rx*10;
          state.pan.y+=(target[1]-(r2.y+r2.height/2))/ry*10;
          clampPan();applyView();
        }
      }
    }
  }catch(e){}
}
/* 视图变换：pan 以 viewBox 单位存储；translate 需乘布局系数 k（viewBox→CSS px） */
/* V15.4 稳健化：布局过渡期 .mapbox.clientWidth 可能异常（实测曾骤降到 296px）。
   记录最近一次正常宽度，异常时复用，避免位移算错把地图缩成一小块。
   阈值取 200：手机竖屏地图约 325px 属正常，不能误判。 */
let _lastK=null;
function svgK(){
  const mb=document.querySelector('.mapbox');
  const w=mb?mb.clientWidth:0;
  if(w>=200){_lastK=w/1520;return _lastK;}
  if(_lastK)return _lastK;
  const wrap=document.querySelector('.wrap');
  const ww=wrap&&wrap.clientWidth?wrap.clientWidth:document.documentElement.clientWidth;
  return Math.max(300,ww-32)/1520;
}
/* V15.11：地形底图 canvas 视口采样。
   旧做法把整张位图塞进 SVG 再 scale(zoom)，高倍需栅格化到数万像素宽→卡顿，
   于是先前用淡出/卸载换流畅，代价是纹理消失成纯色块。
   新做法只把"当前视口覆盖的那一小块原图"画到 canvas：任意倍率采样量恒定，
   纹理始终可见，且 pan/zoom 只做一次 drawImage，不发生整图放大。 */
let _baseImg=null,_baseLoading=false,_cnImg=null,_cnLoading=false;
function initBase(){
  const c=document.getElementById('baseCanvas');
  if(!c||!JS.worldBase||!JS.worldBase.src||_baseLoading)return;
  _baseLoading=true;
  const im=new Image();
  im.onload=()=>{_baseImg=im;drawBase();};
  im.onerror=()=>{_baseImg=null;};
  im.src=JS.worldBase.src;
  /* V16.0：中国区域超清 DEM 地形（2480×1520），仅高倍叠加，首屏不解码 */
  if(JS.cnBase&&JS.cnBase.src&&!_cnLoading){
    _cnLoading=true;
    const ci=new Image();
    ci.onload=()=>{_cnImg=ci;drawBase();};
    ci.onerror=()=>{_cnImg=null;};
    ci.src=JS.cnBase.src;
  }
}
/* V16.30：拖动期间缓存地图容器尺寸，杜绝每帧 getBoundingClientRect 强制同步布局。
   真实浏览器实测：40 步拖动 = 40 次 gBCR → 47ms Layout 尖峰（headless 测不出，gBCR=0ms）。
   地图容器尺寸在拖动中不变，只需在静止帧/窗口 resize/全屏切换时刷新缓存。 */
let _mapRectCache=null;
function getMapRect(){
  const box=$('map');
  if(!box)return null;
  const moving=box.classList.contains('is-camera-moving');
  if(moving&&_mapRectCache)return _mapRectCache;   /* 拖动中：复用缓存，零布局 */
  const r=box.getBoundingClientRect();
  _mapRectCache={width:r.width,height:r.height};
  return _mapRectCache;
}
function drawBase(){
  const c=document.getElementById('baseCanvas');
  if(!c)return;
  const ctx=c.getContext('2d');
  const r=getMapRect();
  if(!r||r.width<10||r.height<10)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const cw=Math.round(r.width*dpr),ch=Math.round(r.height*dpr);
  if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}
  ctx.clearRect(0,0,cw,ch);
  if(!_baseImg||!isOn('base'))return;
  ctx.fillStyle='#f2ebd8';ctx.fillRect(0,0,cw,ch);   /* V16.20：海面回退 V16.18 暖纸色（world.webp 展平基色与此联动） */
  const k=r.width/1520,z=state.zoom,Cx=r.width/2,Cy=r.height/2;
  /* 屏幕 X = C + pan*k + z*(q*k - C)，反解视口左上角 viewBox 坐标 q */
  const wx0=(Cx-(Cx+state.pan.x*k)/z)/k;
  const wy0=(Cy-(Cy+state.pan.y*k)/z)/k;
  const sw=r.width/(z*k),sh=r.height/(z*k);
  const iw=_baseImg.naturalWidth,ih=_baseImg.naturalHeight;
  let sx=(wx0/1520)*iw,sy=((wy0-40)/760)*ih;
  let dw=(sw/1520)*iw,dh=(sh/760)*ih;
  /* 视口可能超出底图上下边界（尤其 1× 全览）：drawImage 遇越界源矩形会整帧不画，
     必须先把源矩形裁到图像内，并按裁掉的比例同步平移/缩放目标矩形。 */
  let dx=0,dy=0,dW=cw,dH=ch;
  if(sx<0){const f=(-sx)/dw;dx+=f*dW;dW-=f*dW;dw+=sx;sx=0;}
  if(sy<0){const f=(-sy)/dh;dy+=f*dH;dH-=f*dH;dh+=sy;sy=0;}
  if(sx+dw>iw){const f=(sx+dw-iw)/dw;dW-=f*dW;dw=iw-sx;}
  if(sy+dh>ih){const f=(sy+dh-ih)/dh;dH-=f*dH;dh=ih-sy;}
  if(dw<=0||dh<=0||dW<=0||dH<=0)return;
  ctx.globalAlpha=.92;
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(_baseImg,sx,sy,dw,dh,dx,dy,dW,dH);
  /* V16.0：高倍时叠加中国区域 DEM 超清地形（2480×1520，真实山脊细节）。
     该图覆盖 lon 73–135 / lat 17–55，按与 proj() 相同的等距经纬映射对齐；
     alpha 仅在陆地非透明，海洋仍露出全球底图，故不会出现矩形边界。 */
  if(_cnImg&&state.zoom>=2.6){
    const CN={x0:(73+180)*PPD,y0:40+(90-55)*PPD,w:62*PPD,h:38*PPD};
    const ix0=Math.max(wx0,CN.x0),iy0=Math.max(wy0,CN.y0);
    const ix1=Math.min(wx0+sw,CN.x0+CN.w),iy1=Math.min(wy0+sh,CN.y0+CN.h);
    if(ix1>ix0&&iy1>iy0){
      const ciw=_cnImg.naturalWidth,cih=_cnImg.naturalHeight;
      const esx=(ix0-CN.x0)/CN.w*ciw,esy=(iy0-CN.y0)/CN.h*cih;
      const edw=(ix1-ix0)/CN.w*ciw,edh=(iy1-iy0)/CN.h*cih;
      const edx=(ix0-wx0)/sw*cw,edy=(iy0-wy0)/sh*ch;
      const edW=(ix1-ix0)/sw*cw,edH=(iy1-iy0)/sh*ch;
      /* V16.19：DEM 饱和度/亮度向江山 terrain_relief（低饱和米色浮雕）靠拢 + alpha .9 让底层宣纸透出。
         V16.20：saturate(.72) brightness(1.05) 已由 PIL 预烘焙进 cn_hires 资产
         （_precompute_world_q60.py）——删运行时 canvas 滤镜（V16.19 拖动卡顿根因，
         每帧全屏 filter 使 drawBase 0.03ms→数 ms），drawBase 回到纯 drawImage。 */
      ctx.globalAlpha=.9;
      ctx.drawImage(_cnImg,esx,esy,edw,edh,edx,edy,edW,edH);
    }
  }
  ctx.globalAlpha=1;
}
/* V16.37 根治「放大拖动矩形色块」：拖动中 baseCanvas 被隐藏（V16.30 性能优化），
   而 SVG 海色矩形在底图开启时 fill-opacity=0（透明），导致位图代理只有矢量层、
   没有 DEM 地形纹理——拖动中地形变浅米色、政区色块浮起成方块，松手底图恢复即"复原"。
   此函数把【裁剪窗口】对应的底图（全球底图 + 中国 DEM）画到临时 canvas，
   与 SVG 矢量位图合成，使拖动中与松手后视觉完全一致。采样为 build 时一次性，非每帧。 */
function _cibBaseCanvas(vx,vy,vw,vh,ow,oh){
  const cv=document.createElement('canvas');cv.width=ow;cv.height=oh;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#f2ebd8';ctx.fillRect(0,0,ow,oh);   /* 海面暖纸色，与 drawBase 一致 */
  if(!_baseImg||!isOn('base'))return cv;
  const iw=_baseImg.naturalWidth,ih=_baseImg.naturalHeight;
  let sx=(vx/1520)*iw,sy=((vy-40)/760)*ih;
  let dw=(vw/1520)*iw,dh=(vh/760)*ih;
  /* 源矩形越界时裁剪，并按比例同步目标矩形（与 drawBase 同一套逻辑） */
  let dx=0,dy=0,dW=ow,dH=oh;
  if(sx<0){const f=(-sx)/dw;dx+=f*dW;dW-=f*dW;dw+=sx;sx=0;}
  if(sy<0){const f=(-sy)/dh;dy+=f*dH;dH-=f*dH;dh+=sy;sy=0;}
  if(sx+dw>iw){const f=(sx+dw-iw)/dw;dW-=f*dW;dw=iw-sx;}
  if(sy+dh>ih){const f=(sy+dh-ih)/dh;dH-=f*dH;dh=ih-sy;}
  if(dw>0&&dh>0&&dW>0&&dH>0){
    ctx.globalAlpha=.92;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(_baseImg,sx,sy,dw,dh,dx,dy,dW,dH);
  }
  if(_cnImg&&state.zoom>=2.6){
    const CN={x0:(73+180)*PPD,y0:40+(90-55)*PPD,w:62*PPD,h:38*PPD};
    const ix0=Math.max(vx,CN.x0),iy0=Math.max(vy,CN.y0);
    const ix1=Math.min(vx+vw,CN.x0+CN.w),iy1=Math.min(vy+vh,CN.y0+CN.h);
    if(ix1>ix0&&iy1>iy0){
      const ciw=_cnImg.naturalWidth,cih=_cnImg.naturalHeight;
      const esx=(ix0-CN.x0)/CN.w*ciw,esy=(iy0-CN.y0)/CN.h*cih;
      const edw=(ix1-ix0)/CN.w*ciw,edh=(iy1-iy0)/CN.h*cih;
      const edx=(ix0-vx)/vw*ow,edy=(iy0-vy)/vh*oh;
      const edW=(ix1-ix0)/vw*ow,edH=(iy1-iy0)/vh*oh;
      ctx.globalAlpha=.9;ctx.drawImage(_cnImg,esx,esy,edw,edh,edx,edy,edW,edH);
    }
  }
  ctx.globalAlpha=1;
  return cv;
}
/* V15.6：主图与路线叠加层共用同一 transform，保证路线与疆域严丝合缝 */
/* V16.11：照搬江山时序「相机快速路径」——拖动/缩放过程中只改 transform（GPU 合成），
   跳过 O(节点数) 的文字遍历、canvas 底图重采样、比例尺与徽标更新；松手后再一次性补齐。
   这是「内容更多却更流畅」的核心：拖动只移动已画好的图层，不重建/不复算。 */
let _viewRAF=0,_viewPendingFull=false,_wheelT=null,_mzbT=0;
let _geomZoom=null;   /* V16.22：上次 renderMap 几何所用的 zoom（见 renderMap / finishView） */
function applyView(fast){
  const k=svgK();
  const tf=`translate(${(state.pan.x*k).toFixed(1)}px,${(state.pan.y*k).toFixed(1)}px) scale(${state.zoom})`;
  const s=document.querySelector('#map svg');
  if(s)s.style.transform=tf;
  const ov=$('mapOverlay');
  if(ov)ov.style.transform=tf;
  if(fast){
    /* V16.30：真机实测 drawBase 的 drawImage 是主线程瓶颈（Task 150→72ms）。
       拖动时 canvas 已隐藏（drag-hidden）、SVG 海色矩形兜底，此处完全不重绘，
       松手时 finishView 无条件补一次精确重绘。真正看图软件式零重绘。 */
    _viewPendingFull=true;
    return;
  }
  finishView();
}
/* V16.14：把屏幕恒定描边修正独立出来，任何非快速视图变更（renderMap 重建、centerOn 定位、
   resetView、zoomAt 慢路径）都必须执行。旧版把它塞在 finishView 的 guard 里，
   guard 为 false 时直接 return → centerOn/程序调用后高倍出现白色星芒（真 bug）。
   V16.19：晕宽按江山各 caption 原值分级（屏幕 px）——polity 3.1 / nb-cap 2.8 / region 2.3 /
   province 2.1 / site 2.5 / neighbor 1.8 / 其余 2；fz() 换算保持放大后恒定。 */
function fixTextStroke(){
  _mapTexts.forEach(t=>{
    const cl=t.getAttribute('class')||'';
    let w=2.6;
    /* V16.25：晕边整体加宽（原 1.8-3.1px → 2.4-4px），高倍下密集红点+相邻字之间
       让地名"浮出来"、不再被压盖；保持按江山分级的高低关系。 */
    if(cl.indexOf('polity-label')>=0)w=cl.indexOf('nb-cap')>=0?3.6:4;
    else if(cl.indexOf('prov-label')>=0)w=2.8;
    else if(cl.indexOf('region-label')>=0)w=3;
    else if(cl.indexOf('site-label')>=0)w=3.2;
    else if(cl.indexOf('nb-label')>=0)w=2.4;
    else if(cl.indexOf('cor-label')>=0)w=2.8;
    else if(cl.indexOf('wshape-label')>=0)w=2.8;
    else if(cl.indexOf('wa-label')>=0)w=2.8;
    /* V16.21：描边用独立换算，不受 fz 的屏幕字号下限抬高（否则高倍晕边变粗）。 */
    t.style.strokeWidth=(w/state.zoom).toFixed(2)+'px';
  });
}
function finishView(){
  const need=_viewPendingFull||_viewRAF;
  _viewPendingFull=false;
  /* V16.22 核心修复：缩放快速路径只改 CSS transform，字号/圆点/线宽仍是旧 zoom 固化的值。
     若几何 zoom 与当前 zoom 不符，立即用新 zoom 重建一次（renderMap 内会置 _geomZoom=zoom，
     不会递归）——彻底消除"字/点巨大模糊""缩小到世界再放大失真"的时序根因。
     缩放结束频率低（滚轮 180ms 防抖 / 捏合松手），单次 renderMap 中位 14ms，可接受。 */
  if(_geomZoom!==null&&Math.abs(_geomZoom-state.zoom)>0.001){
    /* 清掉 zoomAt 非快速路径排队的 scheduleRedraw(240ms)，避免同一缩放重建两次→频闪。 */
    if(_redrawT){clearTimeout(_redrawT);_redrawT=null;}
    renderMap(true);
  }
  /* V16.1：CSS 里的 stroke-width:2px 会被 zoom 一起放大，32× 下变成几十像素白色星芒。
     统一改成由 fz() 换算的屏幕恒定描边，放大后地名只留细细的纸色晕边。 */
  fixTextStroke();
  drawBase();                        /* V15.11：底图按新视口采样；松手后补画，避免每帧重采样 */
  /* V16.38：工具栏角标 + 地图右上角悬浮角标同步显示当前倍率 */
  const _zt=state.zoom.toFixed(1)+'×';
  const zb=$('zoomBadge');if(zb)zb.textContent=_zt;
  const mzb=$('mapZoomBadge'),mzv=$('mapZoomVal');
  if(mzv)mzv.textContent=_zt;
  const _isDrag=$('map')&&$('map').classList.contains('is-camera-moving');
  if(mzb&&!_isDrag){   /* 缩放结束才脉冲，拖动中不逐帧动画（护性能） */
    mzb.classList.remove('pulse');void mzb.offsetWidth;mzb.classList.add('pulse');
    clearTimeout(_mzbT);_mzbT=setTimeout(()=>{if(mzb)mzb.classList.remove('pulse');},320);
  }
  updateScalebar();
  /* V16.31：位图代理的失效判断交给拖动路径（_cibSync 内按余量实时判定），
     此处只负责低倍时释放内存——避免与 _cibSync 互相覆盖造成"SVG隐藏但位图未显示"的空白。 */
  if(state.zoom<_CIB_MIN_ZOOM&&(_cibState!==0||_cibBitmap))_cibReset();
  /* V16.41 预热：缩放/定位稳定后（非拖动帧）若有资格且位图未就绪，立即异步预生成。
     这样用户下一次按下拖动时位图已就绪，可第一帧就接管，消除"首次拖动等栅格化"的卡顿。
     生成在 requestIdleCallback/异步 createImageBitmap 中，不阻塞当前帧。 */
  if(state.zoom>=_CIB_MIN_ZOOM&&_cibState===0&&!(_cibState===2&&_cibZoom===state.zoom)){
    if(window.requestIdleCallback)requestIdleCallback(()=>_cibBuild(),{timeout:200});
    else setTimeout(()=>_cibBuild(),0);
  }
  return need;
}
/* V16.31：高倍拖动「位图代理」——根治放大后按下/松手卡顿。
   根因（真机 CDP 实测，DPR=2）：zoom≥16 时 SVG 矢量层要在数万像素尺度栅格化，
   32× 下拖动首帧 max 166-183ms。已排除：视口裁剪(浏览器本已自动做)、改 viewBox(反慢百倍)、
   命中测试、class 切换——全部无效，只有「不栅格化矢量」才归零。
   方案：拖动期间把 SVG 藏起来，用 createImageBitmap 预先异步栅格化的位图顶替（GPU 合成，
   零矢量栅格化），松手恢复矢量保清晰与交互。
   createImageBitmap 已是 Baseline 广泛可用（2021-09 起），无需任何 flag。
   实测：32× 拖动 max 183ms→17.8ms，尖峰 3→0。

   设计要点（踩过的坑）：
   ① 位图在**进入高倍后**就预生成并缓存，松手不销毁——否则每次拖动都要重付 100ms 序列化成本；
   ② 位图未就绪时**绝不隐藏 SVG**（否则用户看到空白，比卡更糟）；
   ③ 位图覆盖「视口+余量」，pan 超出余量即失效，失效时回退矢量；
   ④ renderMap 重建 SVG 后需重新接管显隐，故用 class 而非 inline style 持久化状态。 */
const _CIB_MIN_ZOOM=2;           /* V16.41 全倍率统一：2× 起位图代理接管。旧版 12× 起用，导致用户日常 2-8× 拖动一直走
   SVG 全量矢量栅格化老路径（579-686 节点，每帧重栅格化）——这才是"各种倍率都卡"的根源。
   位图尺寸与倍率无关(sw=1520/z×(1+2PAD)，乘 z×k 后 z 抵消)，故低倍同样只占 9MP，无额外成本。
   1× 全览拖动范围极小(clampPan 限 ±0)且矢量足够轻，保留矢量；2× 起统一走位图。 */
const _CIB_PAD=0.5;             /* V16.40：0.35→0.5，适度加大余量减少重建频率（PAD=1.0位图达20MP/81MB过大）。 */
const _CIB_MAXPX=8e6;           /* V16.42 根本修复：拖动代理位图的物理像素硬上限（8MP≈3300×2400）。
   位图只是拖动临时替身、松手恢复矢量，无需屏幕原生分辨率。旧版无上限，全屏3072@DPR2
   一张位图达8300万像素/333MB，核显每帧合成巨纹理→卡；headless虚拟时钟测不出，故14版漏诊。
   限 8MP 后任何屏幕都 ≤32MB/张，CSS 尺寸不变故几何对齐不受影响，仅拖动中轻微降采样。 */
const _CIB_PREFETCH=0.15;       /* V16.40：视口距位图边缘小于此比例(相对视口宽)即提前异步重建下一张，
   此时旧位图仍覆盖视口→继续用位图，杜绝回退高倍矢量栅格化造成的卡顿。
   0.15 是平衡：太大(0.35)会导致滑动中每隔十几像素就重建一次(35次/1800px)，太小则来不及预取而真出界。 */
let _cibState=0;                 /* 0=空闲 1=生成中 2=就绪 */
let _cibSeq=0;                   /* 序号：丢弃过期的异步结果 */
let _cibCanvas=null,_cibBitmap=null,_cibSrc=null,_cibZoom=null;

function _cibVars(){
  const cs=getComputedStyle(document.documentElement),v={};
  ['paper','paper2','paper3','ink','ink2','dim','cinnabar','cinnabar2','gold','jade','azure','violet','line']
    .forEach(n=>{v['--'+n]=cs.getPropertyValue('--'+n).trim();});
  return v;
}
/* 把当前 SVG 序列化成独立可栅格化的 SVG 字符串（内联计算样式 + 解析 CSS 变量）。
   V16.34 根治「放大拖动放射状楔形」：独立 SVG 没有页面 CSS，计算样式里的 none
   必须也写进 style。旧版跳过 none，导致 .river-path 的 fill:none 丢失，
   开放河道被浏览器按默认黑色闭合填充，放大后变成从中心辐射的深棕/灰色楔形。 */
function _cibSerialize(){
  const m=$('map'),svg=m&&m.querySelector('svg');if(!svg)return null;
  const VARS=_cibVars();
  const clone=svg.cloneNode(true);
  const src=svg.querySelectorAll('*'),dst=clone.querySelectorAll('*');
  const KEYS=['stroke','stroke-width','stroke-opacity','stroke-dasharray','stroke-linecap',
    'stroke-linejoin','fill','fill-opacity','fill-rule','clip-rule','font-size','font-family',
    'font-weight','font-style','letter-spacing','opacity','paint-order','display','visibility',
    'vector-effect','stroke-miterlimit'];
  const NONE_KEYS=['fill','stroke','display','visibility'];
  const ATTRS=['fill','stroke','stop-color','flood-color'];
  for(let i=0;i<src.length;i++){
    try{
      const d=dst[i];
      for(const a of ATTRS){
        const av=d.getAttribute(a);
        if(av&&av.indexOf('var(')>=0)
          d.setAttribute(a,av.replace(/var\((--[a-zA-Z0-9-]+)\)/g,(_,k)=>VARS[k]||'#000'));
      }
      const cs=getComputedStyle(src[i]);let st='';
      /* V16.38 根治「放大拖动浅米色方块」决定性根因：
         拖动中 CSS `#map.is-camera-moving rect[fill="url(#cSea)"]{fill-opacity:1!important}`
         把海色矩形的 computed fill-opacity 强制成 1。位图代理若在拖动开始后才生成，
         _cibSerialize 就把这个 1 烤进位图 → 不透明海色盖住 V16.37 合成的 DEM 底图 → 方块。
         位图里已有真实底图，海色必须恒为透明，故强制覆盖为 0（与静止时一致）。
         勿删：这条兜底必须覆盖 !important 带来的 computed 值。 */
      const isSea=src[i].tagName==='rect'&&(src[i].getAttribute('fill')||'').indexOf('cSea')>=0;
      /* V16.41：底图关闭时位图代理没有 DEM 可透出，海色必须保留（否则陆地/海洋都露暖纸色）；
         仅底图开启时强制透明让 DEM 透出。旧版无条件=0，在低倍启用位图后会导致关底图变空白。 */
      const seaTransparent=isSea&&isOn('base');
      for(const k of KEYS){
        let v=cs.getPropertyValue(k);
        if(k==='fill-opacity'&&seaTransparent)v='0';
        if(!v||v==='normal'||v==='0px')continue;
        if(v==='none'&&NONE_KEYS.indexOf(k)<0)continue;
        st+=k+':'+v+';';
      }
      if(st)d.setAttribute('style',(d.getAttribute('style')||'')+st);
    }catch(e){}
  }
  clone.style.transform='';
  clone.setAttribute('width','1520');clone.setAttribute('height','840');
  let xml=new XMLSerializer().serializeToString(clone);
  xml=xml.replace(/var\((--[a-zA-Z0-9-]+)\)/g,(_,k)=>VARS[k]||'#000');
  return xml;
}
/* 视口在 viewBox 坐标系中的窗口（与 drawBase 同一套反解公式）。
   V16.35 根治回归：旧版每次调用都 getBoundingClientRect()，而它在 applyView 写完
   transform 之后被 _cibCovers/_cibTrack 各调一次 → 40 步拖动 78 次强制同步布局，
   高倍 TaskDuration 77ms→243ms（3倍）。改用 V16.30 的 getMapRect() 缓存：
   拖动中复用静止帧缓存的尺寸，零 gBCR；地图容器尺寸本就不随 pan/zoom 变化。 */
function _cibViewport(){
  const r=getMapRect();if(!r||r.width<10||r.height<10)return null;
  const k=r.width/1520,z=state.zoom,Cx=r.width/2,Cy=r.height/2;
  const wx0=(Cx-(Cx+state.pan.x*k)/z)/k, wy0=(Cy-(Cy+state.pan.y*k)/z)/k;
  return {r,k,z,wx0,wy0,vw:1520/z,vh:840/z};
}
/* 预生成当前视口（含余量）的位图代理；异步，不阻塞交互 */
function _cibBuild(force){
  if(state.zoom<_CIB_MIN_ZOOM)return;
  if(_cibState===1)return;
  if(!force&&_cibState===2&&_cibZoom===state.zoom)return;   /* 同倍率复用；预取时 force 强制重建 */
  const m=$('map'),svg=m&&m.querySelector('svg');if(!svg)return;
  const vp=_cibViewport();if(!vp)return;
  const seq=++_cibSeq;
  _cibState=1;
  let xml;try{xml=_cibSerialize();}catch(e){_cibState=0;return;}
  if(!xml){_cibState=0;return;}
  const {r,z,k,wx0,wy0,vw,vh}=vp;
  const blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const img=new Image();
  img.onload=()=>{
    URL.revokeObjectURL(url);
    if(seq!==_cibSeq)return;
    const sx=Math.max(0,wx0-vw*_CIB_PAD), sy=Math.max(0,wy0-vh*_CIB_PAD);
    const sw=Math.min(1520-sx,vw*(1+2*_CIB_PAD)), sh=Math.min(840-sy,vh*(1+2*_CIB_PAD));
    if(sw<=0||sh<=0){_cibState=0;return;}
    const dpr=Math.min(2,window.devicePixelRatio||1);
    /* V16.33 根治「放大拖动色块撕裂」：canvas 必须按【裁剪窗口的屏幕尺寸】绘制，
       不是视口尺寸。裁剪窗口是 viewBox 的 sw×sh，屏幕尺寸 = z*sw*k（k=r.width/1520）。
       因 sw=vw*(1+2PAD)≈视口1.7倍，正确宽度应=r.width*1.7；旧代码误用 r.width，
       位图内容被压小 1.7 倍 → 拖动时位图盖不住视口、与松手后 SVG 错位（用户照片撕裂）。
       修法：canvas 像素/CSS 尺寸都按 z*sw*k / z*sh*k，与 SVG 的 scale(z) 变换完全一致。 */
    const cssW=z*sw*k, cssH=z*sh*k;
    let ow=Math.round(cssW*dpr), oh=Math.round(cssH*dpr);
    /* V16.42 根本修复「全屏大屏拖动卡」：位图只是拖动期间的临时替身，松手立刻恢复清晰 SVG，
       物理像素无需等于屏幕原生。旧版无上限：全屏3072×1920@DPR2 时 cssW=6144 → ow=12288，
       位图达 12288×6791=8300万像素/333MB，双缓冲666MB，核显每帧合成这张巨纹理必然卡。
       headless 用虚拟时钟测不出（永远16.7ms），所以 V16.28-41 一直没发现。
       修法：物理像素总数硬上限 8MP，超限按比例等比缩小 ow/oh；CSS 尺寸 cssW/cssH 保持不变，
       几何定位与对齐公式完全不动（_cibTrack 用 CSS 坐标），仅拖动中轻微降采样，
       松手恢复矢量清晰度——这正是看图软件的「拖动低清代理、停下高清」标准做法。 */
    if(ow*oh>_CIB_MAXPX){const f=Math.sqrt(_CIB_MAXPX/(ow*oh));ow=Math.max(1,Math.round(ow*f));oh=Math.max(1,Math.round(oh*f));}
    createImageBitmap(img,sx,sy,sw,sh,{resizeWidth:ow,resizeHeight:oh,resizeQuality:'medium'})
      .then(bmp=>{
        if(seq!==_cibSeq){try{bmp.close();}catch(e){}return;}
        if(_cibBitmap){try{_cibBitmap.close();}catch(e){}}
        _cibBitmap=bmp;
        /* sx/sy 是裁剪起点在 viewBox 的坐标；位图左上角对齐到该点 */
        _cibSrc={sx,sy,sw,sh,ow,oh};
        _cibZoom=state.zoom;
        /* 位图 canvas 挂在 #map 内（与 SVG 同一坐标系，left/top:0 即对齐，无需换算偏移）。
           renderMap 用 svg.innerHTML=h 重写 #map 会清掉它——所以 renderMap 重建时
           会先摘下 canvas 再挂回（见 renderMap 内 _cibKeep）。isConnected 校验兜底。 */
        const host=m;
        /* V16.40 双缓冲：画到全新的 canvas，完成后原子替换旧的。
           旧的 _cibCanvas 在整个异步生成期间保持原样继续显示（预取不闪断、不回退矢量）。 */
        const next=document.createElement('canvas');
        next.id='cibCanvas';
        next.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:5;display:none';
        next.width=ow;next.height=oh;
        next.style.width=cssW+'px';next.style.height=cssH+'px';   /* V16.33：与裁剪窗口屏幕尺寸一致 */
        const ctx=next.getContext('2d');
        /* V16.37：先铺底图（含 DEM 地形），再叠 SVG 矢量位图——拖动中与松手后视觉一致，
           消除"拖动出现方块、松手复原"。海色矩形在底图开启时透明，正好让底图透出。 */
        const baseCv=_cibBaseCanvas(sx,sy,sw,sh,ow,oh);
        if(baseCv)ctx.drawImage(baseCv,0,0);
        ctx.drawImage(bmp,0,0);
        /* 原子切换：新 canvas 挂上、旧 canvas 摘下。保留正在显示的 display/transform 由 _cibSync 统一写。 */
        if(_cibCanvas&&_cibCanvas.parentNode)_cibCanvas.parentNode.removeChild(_cibCanvas);
        if(next.parentNode!==host)host.appendChild(next);
        _cibCanvas=next;
        _cibState=2;
        _cibSync();           /* 就绪后若仍在拖动，立即接管 */
      })
      .catch(()=>{if(seq===_cibSeq)_cibState=0;});
  };
  img.onerror=()=>{URL.revokeObjectURL(url);if(seq===_cibSeq)_cibState=0;};
  img.src=url;
}
/* 当前 pan 是否仍在位图余量内。
   V16.40：预取重建期间 _cibState=1，但旧位图(_cibSrc)仍完整覆盖视口——
   此时必须继续认可它（返回 true），否则预取反而触发回退矢量。故不再要求 state===2，
   改为只要有有效的 _cibSrc 且几何覆盖即 true。真正出界时 _cibSrc 会随 _cibReset 清空。 */
function _cibCovers(){
  if(!_cibSrc||_cibZoom!==state.zoom)return false;
  const vp=_cibViewport();if(!vp)return false;
  const s=_cibSrc;
  return vp.wx0>=s.sx-0.5 && vp.wy0>=s.sy-0.5 &&
         vp.wx0+vp.vw<=s.sx+s.sw+0.5 && vp.wy0+vp.vh<=s.sy+s.sh+0.5;
}
/* 位图跟随拖动：把位图左上角对齐到裁剪起点对应的屏幕位置（GPU 合成，零重绘） */
function _cibTrack(){
  if(!_cibCanvas||!_cibSrc)return;
  const vp=_cibViewport();if(!vp)return;
  /* 裁剪起点(sx,sy) 在当前视口中的屏幕偏移：屏幕X = C + pan*k + z*(q*k - C) */
  const {k,z}=vp,Cx=vp.r.width/2,Cy=vp.r.height/2;
  const px=Cx+state.pan.x*k+z*(_cibSrc.sx*k-Cx);
  const py=Cy+state.pan.y*k+z*(_cibSrc.sy*k-Cy);
  _cibCanvas.style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`;
}
/* 统一决策：拖动中且位图可用→显示位图藏 SVG；否则显示 SVG 藏位图。绝不出现两者都不可见。
   V16.40：预测性预取，根治「放大后连续滑动卡」——
   旧逻辑等在「位图完全出界」才重建，而重建期间旧位图已清空、新位图未就绪，被迫回退高倍 SVG 矢量层
   （首帧栅格化 166-183ms），连续滑动时每隔几帧就卡一下。
   新逻辑：视口用到位图余量一半时就提前异步重建【新位图】，此时旧位图仍完整覆盖视口、
   继续接管显示（useBmp=true），新位图就绪后 _cibBuild 内部无缝替换 _cibSrc——全程不回退矢量。 */
function _cibSync(){
  const m=$('map');if(!m)return;
  const dragging=m.classList.contains('is-camera-moving');
  /* 位图此刻确认可用才接管；否则一律显示 SVG（绝不空白） */
  const useBmp=dragging&&!!_cibCanvas&&_cibCovers();
  if(dragging&&state.zoom>=_CIB_MIN_ZOOM){
    if(!useBmp){
      /* 真出界（旧位图已无法覆盖）：清空重建，本次仍走矢量（兜底，正常不应发生） */
      if(_cibState!==1){_cibReset();_cibBuild();}
    }else if(_cibState===2){
      /* 关键预取：视口已用掉位图一半以上余量→提前异步生成下一张。
         旧位图仍覆盖视口，本次照常显示它，用户零感知；新图就绪自动替换。 */
      const vp=_cibViewport(),s=_cibSrc;
      if(vp&&s){
        const mL=vp.wx0-s.sx,mR=(s.sx+s.sw)-(vp.wx0+vp.vw);
        const mT=vp.wy0-s.sy,mB=(s.sy+s.sh)-(vp.wy0+vp.vh);
        const minM=Math.min(mL,mR,mT,mB);
        /* 余量阈值：视口尺寸的 0.35 倍——走到一半就预取，留出异步生成时间 */
        if(minM<vp.vw*_CIB_PREFETCH)_cibBuild(true);   /* force：绕过同倍率复用，不 Reset！旧位图继续显示 */
      }
    }
  }
  /* 状态最后统一写：SVG 与位图必有其一可见 */
  const sv=m.querySelector('svg');
  if(sv)sv.style.visibility=useBmp?'hidden':'';
  if(_cibCanvas)_cibCanvas.style.display=useBmp?'block':'none';
  if(useBmp)_cibTrack();
}
/* 彻底释放（切朝代/低倍/退出时）。必须把 SVG 恢复可见——它是唯一的状态权威。 */
function _cibReset(){
  _cibSeq++;_cibState=0;_cibZoom=null;
  if(_cibBitmap){try{_cibBitmap.close();}catch(e){}_cibBitmap=null;}
  _cibSrc=null;
  const m=$('map');
  if(m){const s=m.querySelector('svg');if(s)s.style.visibility='';}
  if(_cibCanvas)_cibCanvas.style.display='none';
}
/* V16.28：同步直改跟手模式——图片查看器式零延迟。
   旧版 rAF 合并会引入最多 1 帧(16ms)跟手延迟（pointermove → 等下一帧 → transform），
   实测 applyView(true) 仅 0.1ms，同步写完全负担得起。
   实测预热后 rAF 合并与同步直改帧率同为 17.7ms/zero 掉帧，但同步直改消除跟手延迟。 */
function scheduleView(){
  const m=$('map');if(m)m.classList.add('is-camera-moving');   /* 进入性能模式 */
  const c=$('baseCanvas');if(c)c.classList.add('drag-hidden');  /* 隐藏底图canvas，零重绘 */
  if(_viewRAF){cancelAnimationFrame(_viewRAF);_viewRAF=0;}      /* 清掉可能残留的排队帧 */
  /* V16.31：高倍时预生成位图代理（异步，就绪后自动接管；未就绪仍走矢量，绝不空白）。
     条件按「倍率是否匹配」而非仅状态——倍率变了旧位图不可用，必须重建。 */
  if(state.zoom>=_CIB_MIN_ZOOM&&_cibState!==1&&!(_cibState===2&&_cibZoom===state.zoom))_cibBuild();
  applyView(true);
  _cibSync();
}
/* 松手：取消未出的帧，退出性能模式，出最终 transform + 补齐精细重绘 */
function commitView(){
  if(_viewRAF){cancelAnimationFrame(_viewRAF);_viewRAF=0;}
  const m=$('map');if(m)m.classList.remove('is-camera-moving');
  const c=$('baseCanvas');if(c)c.classList.remove('drag-hidden');
  _cibSync();   /* V16.31：退出拖动→恢复矢量层（清晰 + 可交互）；位图保留供下次拖动复用 */

  applyView(false);
}
/* 比例尺：屏幕恒定 100px 目标长度，按画布中心纬度换算千米并取整（1/2/5×10ⁿ） */
function updateScalebar(){
  const el=$('scalebar');if(!el)return;
  const z=state.zoom,k=svgK(),pxPerDeg=z*k*PPD;
  const latC=90-((420-state.pan.y/z)-40)/PPD;
  const kmPerPx=111.32*Math.max(.15,Math.cos(latC*Math.PI/180))/pxPerDeg;
  const target=100*kmPerPx;
  let km=1,best=1e18;
  for(let e=0;e<6;e++)for(const m of[1,2,5]){const v=m*Math.pow(10,e);const d=Math.abs(v-target);if(d<best){best=d;km=v;}}
  el.firstElementChild.style.width=(km/kmPerPx).toFixed(0)+'px';
  el.lastElementChild.textContent=km+' 千米';
}
function clampPan(){const mx=760*(state.zoom-1),my=420*(state.zoom-1);state.pan.x=Math.max(-mx,Math.min(mx,state.pan.x));state.pan.y=Math.max(-my,Math.min(my,state.pan.y));}
/* 交互清除城池选中：拖动/缩放代表新的意图，避免高亮圆点"迟迟不消失"的滞留感 */
function clearActive(){
  if(!state.activeSite)return;
  state.activeSite=null;
  document.querySelectorAll('#map svg .site-dot.active').forEach(n=>n.classList.remove('active'));
}
/* 以视口锚点缩放：fx/fy 为锚点相对画布中心的 viewBox 偏移，缩放前后锚点所指地理位置不动。
   推导：X = C + T + z*(q*k - C)，令同一 q 在 z' 下仍映射到 X 解得 T' = T*(z'/z) + (X-C)*(1-z'/z)。 */
function zoomAt(fx,fy,z1,fast){
  const z0=state.zoom;
  z1=Math.min(MAX_ZOOM,Math.max(1,z1));
  if(z1===z0)return;
  const s=z1/z0;
  state.pan.x=state.pan.x*s+fx*(1-s);
  state.pan.y=state.pan.y*s+fy*(1-s);
  state.zoom=z1;
  clearActive();
  clampPan();
  /* V16.32：缩放与拖动分开处理。
     缩放时底图 canvas 必须与 SVG 的 transform 严格同步：旧版把缩放也塞进 scheduleView
     （拖动快速路径），会隐藏 canvas 并只改 SVG transform；一旦 canvas 在合成时序里仍可见，
     就是以"旧 zoom/pan 采样的底图"叠加"新 zoom 的 SVG"，两者缩放中心不同 → 放射状楔形
     撕裂，松手后 finishView 重绘才恢复（用户照片现象：缩小时错乱、松手复原）。
     修法：缩放用专门的快速路径——不隐藏 canvas，applyView 后立即按新 zoom/pan 重采样底图。
     drawBase 单次 <1ms，缩放是低频操作，负担得起；拖动 pan 仍走原隐藏路径，跟手性能不变。 */
  if(state.zoom>=_CIB_MIN_ZOOM){
    /* 高倍：底图由位图代理接管，保持原快速路径（V16.31 已验证性能 33/50ms）。
       实测高倍 drawBase 全尺寸重采样 ~80ms，不能在缩放帧同步调用，否则严重退化。 */
    if(fast)scheduleView();
    else{applyView(false);scheduleRedraw();}
  }else if(fast){
    /* V16.32：低倍缩放的错乱修复——底图与 SVG 必须同帧同步。
       不走 scheduleView（它会隐藏 canvas，导致旧采样底图与新 transform 的 SVG 错位→放射状撕裂），
       改为不隐藏 canvas + 立即按新 zoom/pan 重采样（低倍 drawBase 实测 <1ms）。 */
    if(_viewRAF){cancelAnimationFrame(_viewRAF);_viewRAF=0;}
    const m=$('map');if(m)m.classList.remove('is-camera-moving');
    applyView(true);          /* fast 路径：只置 _viewPendingFull，不重绘 */
    drawBase();               /* 立即按新 zoom/pan 重采样底图，与 SVG 同帧对齐 */
    _viewPendingFull=true;
  }
  else{applyView(false);scheduleRedraw();}
}
/* 锚点换算：#map 未被变换，其布局盒即 svg 未变换位置（getBoundingClientRect 不受子级 transform 影响） */
function viewAnchor(ev,box){const r=box.getBoundingClientRect();const k=r.width/1520||1;return [(ev.clientX-r.left-r.width/2)/k,(ev.clientY-r.top-r.height/2)/k];}
/* 缩放手势结束后防抖重绘：恢复 sw()/fz() 屏幕恒定线宽与远近景 LOD（保留弹卡） */
let _redrawT=null;
function scheduleRedraw(){if(_redrawT)clearTimeout(_redrawT);_redrawT=setTimeout(()=>{_redrawT=null;
  /* V16.22：finishView 若已用新 zoom 重建过，几何已同步，跳过重复重建（杜绝频闪）。 */
  if(_geomZoom!==null&&Math.abs(_geomZoom-state.zoom)<0.001)return;
  renderMap(true);},240);}
let _drag=null,_dragMoved=false;
function bindPan(){
  const box=$('map');
  const ptrs=new Map();let pinch=null;
  box.addEventListener('pointerdown',ev=>{
    if(ev.button!==0)return;
    ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(ptrs.size===2){_drag=null;const it=[...ptrs.values()];pinch={d:Math.hypot(it[0].x-it[1].x,it[0].y-it[1].y),z:state.zoom};_dragMoved=true;return;}
    // 不立即捕获：原地点击要让 click 正常落到城池/锚点上
    _drag={sx:ev.clientX-state.pan.x*svgK(),sy:ev.clientY-state.pan.y*svgK(),id:ev.pointerId,cap:false};
    _dragMoved=false;
  });
  box.addEventListener('pointermove',ev=>{
    if(ptrs.has(ev.pointerId))ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(ptrs.size===2&&pinch){
      const it=[...ptrs.values()];const d=Math.hypot(it[0].x-it[1].x,it[0].y-it[1].y);
      const mx=(it[0].x+it[1].x)/2,my=(it[0].y+it[1].y)/2;
      const [fx,fy]=viewAnchor({clientX:mx,clientY:my},box);
      zoomAt(fx,fy,state.zoom*(d/pinch.d),true);
      pinch.d=d;return;
    }
    if(!_drag||ptrs.size>1)return;
    const k=svgK();
    if(_drag.lx===undefined){_drag.lx=ev.clientX;_drag.ly=ev.clientY;}
    const nx=state.pan.x+(ev.clientX-_drag.lx)/k, ny=state.pan.y+(ev.clientY-_drag.ly)/k;
    if(Math.abs(ev.clientX-_drag.lx)+Math.abs(ev.clientY-_drag.ly)<=4)return;
    if(!_drag.cap){_drag.cap=true;_dragMoved=true;try{box.setPointerCapture(_drag.id);}catch(e){}hideTip();clearActive();}
    _drag.lx=ev.clientX;_drag.ly=ev.clientY;
    state.pan.x=nx;state.pan.y=ny;clampPan();
    scheduleView();   /* V16.11：rAF 合并 + 只改 transform，不逐帧重采样底图 */
  });
  const end=ev=>{
    const wasActive=!!(_drag||pinch)||_viewPendingFull;
    ptrs.delete(ev.pointerId);
    if(ptrs.size<2)pinch=null;
    if(_drag)_drag=null;
    if(wasActive&&ptrs.size===0)commitView();   /* 松手补精细重绘（底图/文字/比例尺） */
  };
  box.addEventListener('pointerup',end);
  box.addEventListener('pointercancel',end);
  window.addEventListener('pointerup',end);
  box.addEventListener('click',ev=>{if(_dragMoved){ev.stopPropagation();_dragMoved=false;}},true);
  box.addEventListener('wheel',ev=>{
    ev.preventDefault();
    const d=Math.max(-.45,Math.min(.45,-ev.deltaY*.0022));
    if(!d)return;
    const [fx,fy]=viewAnchor(ev,box);
    zoomAt(fx,fy,state.zoom*(1+d),true);   /* V16.11：快速路径，停手后 finishView 补画 */
    if(_wheelT)clearTimeout(_wheelT);
    _wheelT=setTimeout(()=>{_wheelT=null;commitView();},180);
  },{passive:false});
  /* V16.16：双击缩放——空白处双击以指针位置为锚 ×1.6（快速路径 + 防抖补精细重绘，同滚轮）。
     落在城点/大事图钉/政权/城名等可点元素上的双击直接放行，避免与单击弹卡冲突；拖动误触不缩放。 */
  box.addEventListener('dblclick',ev=>{
    ev.preventDefault();
    if(ev.target.closest('.site-dot,.ms-pin,.wshape,.site-tag,.site-label,.nb-label,.polity-shape,.wshape-label'))return;
    if(_dragMoved)return;
    const [fx,fy]=viewAnchor(ev,box);
    zoomAt(fx,fy,state.zoom*1.6,true);
    if(_wheelT)clearTimeout(_wheelT);
    _wheelT=setTimeout(()=>{_wheelT=null;commitView();},180);
  });
}
function tip(html,ev){const t=$('tipEl')||(()=>{const d=document.createElement('div');d.id='tipEl';d.style.cssText='position:fixed;display:none;z-index:99;pointer-events:none;background:#3b2d20;color:#f4ecd8;border-radius:3px;padding:5px 9px;font-size:11px;box-shadow:0 4px 12px rgba(0,0,0,.3)';document.body.appendChild(d);return d;})();t.innerHTML=html;t.style.display='block';moveTip(ev);}
function moveTip(ev){const t=document.getElementById('tipEl');if(!t||t.style.display==='none')return;if(!ev||typeof ev.clientX!=='number')return;let x=ev.clientX+12,y=ev.clientY+12;if(x+t.offsetWidth>innerWidth-8)x=ev.clientX-t.offsetWidth-12;if(y+t.offsetHeight>innerHeight-8)y=ev.clientY-t.offsetHeight-12;t.style.left=Math.max(4,x)+'px';t.style.top=Math.max(4,y)+'px';}
function hideTip(){const t=document.getElementById('tipEl');if(t)t.style.display='none';}
function renderDynasties(){
  /* V16.27 性能：朝代按钮只在首次构建一次（18 个 DOM + 18 个事件绑定），
     之后切朝代仅切 .on 类——避免每次 setEra 全量 innerHTML 替换引发的重排/重绘。 */
  const box=$('dynasties');
  if(!box.querySelector('.dchip')){
    box.innerHTML=JS.eras.map((e,i)=>`<div class="dchip" data-i="${i}">${esc(e.name)}</div>`).join('');
    box.querySelectorAll('.dchip').forEach(n=>n.onclick=()=>setEra(+n.dataset.i));
  }
  box.querySelectorAll('.dchip').forEach((n,i)=>n.classList.toggle('on',i===state.era));
}
/* 世界大事年份解析："约前18世纪"→-1750、"前509年"→-509、"481年"→481、"20世纪初"→1905 */
function worldEventYear(w){
  if(!w)return null;
  const s=String(w).replace(/\s/g,'');
  let m=/前(\d+)世纪/.exec(s);if(m)return -(parseInt(m[1])-0.5)*100;
  m=/(\d+)世纪/.exec(s);if(m)return parseInt(m[1])*100-50;
  m=/前(\d+)年/.exec(s);if(m)return -parseInt(m[1]);
  m=/(\d{3,4})年/.exec(s);if(m)return parseInt(m[1]);
  return null;
}
function renderEraInfo(){
  const e=JS.eras[state.era];
  const shape=phaseFor(e,state.snap);
  $('yearFromText').innerHTML=(e.from<0?'公元前 <b>':'公元 <b>')+Math.abs(e.from)+'</b> 年';
  $('yearToText').innerHTML=(e.to<0?'至 公元前 <b>':'至 公元 <b>')+Math.abs(e.to)+'</b> 年';
  /* V16.4：现代朝无疆域几何，绝不把 1948 民国底形说成现代疆域（史实准确性） */
  $('dynastyTitle').textContent=e.name+(e.modern?'（现代 · 疆域图未覆盖）':(shape.f!==undefined?`（${shape.f<0?'前':''}${Math.abs(shape.f)}年疆域）`:''));
  const regs=(shape.regions||[]).slice(0,12);
  const pols=shape.polities||[];
  const mains=pols.filter(p=>p.role==='main').map(p=>p.name);
  const rivals=pols.filter(p=>p.role==='rival').map(p=>p.name);
  const nbrs=pols.filter(p=>p.role==='neighbor').map(p=>p.name);
  const wacts=WLD.eras.map((w,i)=>({w,i})).filter(x=>x.w.f<=e.to&&x.w.t>=e.from);
  /* V14 中外对照：以当前时间轴年份为基准，把同期世界大事按"距今年差"排序（近的在前、高亮） */
  const axisY=currentAxisYear();
  const wev=[];const wseen=new Set();
  wacts.forEach(x=>(x.w.events||[]).forEach(v=>{
    if(wseen.has(v.t))return;wseen.add(v.t);
    const yy=worldEventYear(v.w);
    const gap=yy==null?1e9:Math.abs(yy-axisY);
    const nearTxt=gap>=1e9?'':(yy<0?'前'+(-yy):yy)+'年';
    wev.push({...v,_y:yy,_gap:gap,_near:nearTxt});
  }));
  wev.sort((a,b)=>a._gap-b._gap);
  /* 当前精确年份的世界政区主要政权（V12 形变的当前相，取面积前 8 的中文名政权） */
  const wpolNow=(worldPolitiesMorph(axisY).list||[]).filter(p=>/[一-龥]/.test(p.cn)).slice(0,8);
  const wanc=[];const wasen=new Set();
  wacts.forEach(x=>(WLD.anchors||[]).forEach((a,i)=>{if(a.e===x.i&&!wasen.has(a.n))wasen.add(a.n),wanc.push({a,i});}));
  const sm=(JS.eraSummaries||{})[e.key]||'';
  const yTxt=y=>y<0?'前'+(-y):y+'';
  $('eraInfo').innerHTML=`<div class="yr">第 ${state.era+1} / ${JS.eras.length} 朝 · 同期世界：${wacts.map(x=>esc(x.w.n)).join('、')||'—'}</div>
    <div class="cmp">
      <div class="cmp-row"><span class="k">中国</span><span class="v">${esc(e.name)}（${e.from<0?'前':''}${Math.abs(e.from)}—${e.to<0?'前':''}${Math.abs(e.to)}）· 当前 <b>${yTxt(axisY)}</b> 年</span></div>
      <div class="cmp-row"><span class="k">世界</span><span class="v">${wacts.map(x=>esc(x.w.n)).join(' / ')||'—'} · 权威政区约 <b>${WPOL_YR==null?'—':yTxt(WPOL_YR)}</b> 年</span></div>
      <div class="cmp-row"><span class="k">主要政权</span><span class="v">${wpolNow.map(p=>`<span class="cmp-tag"><i style="background:${p.tint}"></i>${esc(p.cn)}</span>`).join('')||'—'}</span></div>
    </div>
    <h3>${esc(e.name)} · ${e.modern?'现代史纪要':'疆域纪要'}</h3>
    ${sm?`<p class="muted" style="margin:0 0 8px;text-align:justify">${esc(sm)}</p>`:''}
    ${e.modern?`<p class="muted" style="margin:0 0 8px;color:var(--cinnabar)">⚠ 1949 年后暂无可靠疆域几何数据，地图底形仅作定位参照，不代表现代疆界。现代史实请查下方大事与知识卡。</p>`:''}
    <p>${e.modern?'公元1949年至今。':'公元'+(e.from<0?'前':'')+Math.abs(e.from)+'年 — '+(e.to<0?'前':'')+Math.abs(e.to)+'年，共 '+(shape.regions||[]).length+' 个政区、'+pols.length+' 个政权标注。缩小看同期世界，放大看中国细节。'}</p>
    <div class="legend"><b style="color:var(--cinnabar)">世界大事（按距今远近 · 当前 ${yTxt(axisY)} 年）：</b><br>${wev.slice(0,7).map(v=>`<div class="ev${v._gap<=60?' near':''}"><b>${esc(v.w)}</b>　${esc(v.t)}${v._gap<1e9?`<span class="gap">（${v._near}${v._gap===0?'·当年':'·距今'+v._gap+'年'}）</span>`:''}</div>`).join('')||'（暂无）'}${wev.length>7?`<div class="ev" style="color:var(--dim)">…等 ${wev.length} 条</div>`:''}</div>
    <div class="legend"><b style="color:var(--cinnabar)">本朝主要政区（点击高亮）：</b><br>
    ${regs.map(r=>`<span class="lgi" data-r="${esc(r.name)}"><i class="swatch" style="background:${e.tint}"></i>${esc(r.name)}</span>`).join('　')||'（无标注）'}</div>
    <div class="legend"><b>域内 / 对峙政权：</b>${esc([...mains,...rivals].join('、'))||'—'}<br>
    <b>域外政权：</b>${esc(nbrs.join('、'))||'—'}</div>
    <div class="legend"><b>世界锚点（同期，点击查看）：</b><br>
    ${wanc.slice(0,14).map(x=>`<span class="xlink" data-wi="${x.i}">${esc(x.a.n)} ›</span>`).join('')+(wanc.length>14?`<span style="color:var(--dim)">等 ${wanc.length} 处</span>`:'')||'—'}</div>
    <div class="legend"><b style="color:var(--cinnabar)">本朝大事（据江山时序年表）：</b><br>
    ${((JS.events||{})[e.key]||[]).map(v=>`<div class="ev"><b>${v.y<0?'前'+(-v.y):v.y}年</b>　${esc(v.t)}${v.src?`<div class="ev-src">📖 ${esc(fmtSrc(v.src))}</div>`:''}</div>`).join('')||'（暂无）'}</div>
    <div class="legend"><b>导览提示</b><br>滚轮/双指缩放：放大看中国细节，缩小看同期世界；点城池与锚点看详情。</div>`;
  $('eraInfo').querySelectorAll('.lgi[data-r]').forEach(n=>n.onclick=()=>{
    const p=document.querySelector(`[data-r="${CSS.escape(n.dataset.r)}"]`);
    if(p){p.style.fillOpacity='.7';setTimeout(()=>p.style.fillOpacity='',900);}
  });
  $('eraInfo').querySelectorAll('.xlink[data-wi]').forEach(n=>n.onclick=()=>showAnchor(+n.dataset.wi));
}

/* V14.9 世界政权简介卡：点击地图上的世界政区弹出（存续年代 / 概况 / 与中国的关联） */
function showPolityCard(name,info){
  const card=$('siteCard');if(!card)return;
  card.innerHTML=`<span class="sclose" title="关闭">✕</span><h4>${esc(name)}</h4>`
    +`<div class="pc-era">${esc(info.t||'')}</div>`
    +`<p class="pc-d">${esc(info.d||'')}</p>`
    +(info.cn?`<div class="pc-cn"><b>与中国的关联</b>：${esc(info.cn)}</div>`:'');
  $('linkCard')?.classList.remove('show');
  card.classList.add('show');
  document.querySelector('#siteCard .sclose').onclick=()=>card.classList.remove('show');
}
/* V14.7 世界史专题：按《纲要下》九大单元分组渲染。
   卡片默认只显示首 2 条要点，点"展开"看全部；点卡片标题跳到对应时代地图。 */
function renderWorldTopics(){
  const box=$('worldTopics');if(!box)return;
  const topics=(WLD&&WLD.topics)||[];
  if(!topics.length){box.innerHTML='';return;}
  const yTxt=y=>y<0?'前'+(-y):y+'';
  let h='';
  const eras=(WLD.eras||[]);
  eras.forEach((era,ei)=>{
    const list=topics.filter(t=>t.era===ei);
    if(!list.length)return;
    h+=`<div class="wt-era">${esc(era.n)}<span style="color:var(--dim);font-weight:400;font-size:11.5px"> · ${yTxt(era.f)}—${yTxt(era.t)}年</span></div>`;
    h+=`<div class="wt-grid">`;
    list.forEach(t=>{
      const pts=t.pts||[];
      const first=pts.slice(0,2),rest=pts.slice(2);
      h+=`<div class="wt-card" data-tid="${esc(t.id)}" data-era="${t.era}">
        <h4>${esc(t.t)}</h4>
        <div class="meta">${esc(t.unit||'')} · 约 ${yTxt(t.f)}—${yTxt(t.t2)} 年</div>
        <ul>${first.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
        ${rest.length?`<ul class="wt-hidden" data-more>${rest.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
        <div class="wt-toggle" data-more-btn>▾ 展开其余 ${rest.length} 条要点</div>`:''}
        <div style="margin:6px 0 2px">${(t.concepts||[]).map(c=>`<span class="cc">${esc(c)}</span>`).join('')}</div>
        ${t.cn?`<div class="cnlink"><b>与中国的关联</b>：${esc(t.cn)}</div>`:''}
      </div>`;
    });
    h+=`</div>`;
  });
  box.innerHTML=h;
  box.querySelectorAll('.wt-card').forEach(card=>{
    card.addEventListener('click',ev=>{
      // 点"展开"按钮：切换折叠，不跳转
      if(ev.target.hasAttribute('data-more-btn')){
        const more=card.querySelector('[data-more]');
        if(more){
          const hid=more.classList.toggle('wt-hidden');
          ev.target.textContent=hid?`▾ 展开其余 ${more.children.length} 条要点`:`▴ 收起`;
        }
        ev.stopPropagation();return;
      }
      // 点卡片本体：跳到对应时代地图并定位到地图区域（V15.2）
      const ei=+card.dataset.era;
      if(!isNaN(ei)){
        setEra(ei);
        setTimeout(()=>{
          state.zoom=4.4;state.pan.x=-1500;state.pan.y=280;
          clampPan();applyView();scheduleRedraw();
          const mb=document.querySelector('.mapbox');
          if(mb)mb.scrollIntoView({behavior:'smooth',block:'center'});
        },80);
      }
    });
  });
}

function setEra(i){const n=JS.eras.length;state.era=((i%n)+n)%n;store('ht_era',''+state.era);
  state.snap=null;state.scrubYear=null;   // 回到该朝极盛相（游标吸附）
  renderDynasties();renderEraInfo();renderMap();buildAxis();}
/* V15.7 反向联动：按地名找相关知识库专题与行迹路线 */
function relatedTopics(kw,eraKeys,limit){
  if(!kw)return [];
  const lim=limit||4;
  const out=[];
  const norm=s=>String(s||'').replace(/[东西南北前后]/g,'');
  const names=(eraKeys||[]).map(k=>ERA_NAME[k]||k).filter(Boolean);
  /* ① 正文里直接提到地名（最精准） */
  (KN||[]).forEach((k,i)=>{
    const txt=(k.title||'')+' '+((k.points||[]).join(''))+' '+(k.era||'');
    if(txt.indexOf(kw)>=0)out.push({i:i,k:k});
  });
  /* ② 不够时，按该城经历过的朝代匹配专题的时期标签（如杭州跨宋元 → 匹配宋元专题） */
  if(out.length<lim&&names.length){
    (KN||[]).forEach((k,i)=>{
      if(out.some(x=>x.i===i))return;
      const ke=k.era||'';
      if(!ke)return;
      if(names.some(n=>{const a=norm(n);return a&&a.length<=2&&ke.indexOf(a)>=0;}))out.push({i:i,k:k});
    });
  }
  return out.slice(0,lim);
}
/* 城池经历过的朝代 → 对应的阶段特征卡（如长安经历秦汉隋唐，就关联这三张） */
function relatedStages(eraKeys,limit){
  const names=(eraKeys||[]).map(k=>ERA_NAME[k]||k).filter(Boolean);
  if(!names.length)return [];
  const norm=s=>String(s||'').replace(/[东西南北前后（].*$/,'').replace(/[东西南北前后]/g,'');
  const out=[];
  (JS.stages||[]).forEach((st,i)=>{
    const sn=st.name||'';
    const hit=names.some(n=>{
      const a=norm(n);
      if(!a||a.length>3)return sn.indexOf(n)>=0;
      return sn.indexOf(a)>=0||sn.indexOf(n)>=0;
    });
    if(hit)out.push({i:i,st:st});
  });
  return out.slice(0,limit||3);
}
function relatedJourneys(kw){
  if(!kw)return [];
  return (JS.journeys||[]).filter(j=>{
    if((j.topics||[]).some(t=>t.indexOf(kw)>=0||kw.indexOf(t)>=0))return true;
    return (j.pts||[]).some(p=>p[0]===kw);
  });
}
function showSite(name){
  const s=JS.settlements[name];if(!s)return;
  state.activeSite=name;
  const evs=(s.eras||[]).map(e=>`<div class="pev"><span class="y">${esc(ERA_NAME[e.k]||e.k)}</span><span>${esc(e.modern||'')}${e.remark?'　'+esc(e.remark):''}</span></div>`).join('');
  /* V15.7：关联专题 + 关联阶段特征 + 关联行迹（把城池接回知识体系） */
  const rk=relatedTopics(name,(s.eras||[]).map(e=>e.k),4), rj=relatedJourneys(name);
  const rs=relatedStages((s.eras||[]).map(e=>e.k),3);
  const rel=`${rk.length?`<div class="site-rel"><span class="t">相关专题</span>
      ${rk.map(r=>`<button class="relbtn" data-rk="${r.i}">${esc(r.k.title.replace(/^专题[一二三四五六七八九十]+·/,''))}</button>`).join('')}</div>`:''}
    ${rs.length?`<div class="site-rel"><span class="t">阶段特征</span>
      ${rs.map(r=>`<button class="relbtn" data-rs="${r.i}">${esc(r.st.name)}</button>`).join('')}</div>`:''}
    ${rj.length?`<div class="site-rel"><span class="t">相关行迹</span>
      ${rj.map(j=>`<button class="relbtn" data-rj="${esc(j.id)}">${esc(j.name)}</button>`).join('')}</div>`:''}`;
  const body=`
    <div class="where">今地：${esc(s.modern||'—')} · 坐标 ${s.lat}°N, ${s.lng}°E · 跨 ${(s.eras||[]).length} 朝沿革</div>
    ${evs||'<div class="muted">暂无分期沿革数据</div>'}
    ${rel}
    <div class="hint">数据 derived from 江山时序 · CHGIS / 《中国历史地图集》 · 点图上其他城池可切换</div>`;
  const bindRel=(root)=>{
    if(!root)return;
    root.querySelectorAll('.relbtn[data-rk]').forEach(b=>b.onclick=()=>{
      const k=KN[+b.dataset.rk];if(!k)return;
      const s2=$('search');if(s2){s2.value=k.title;s2.dispatchEvent(new Event('input'));}
      $('cards')?.scrollIntoView({behavior:'smooth',block:'start'});
    });
    root.querySelectorAll('.relbtn[data-rj]').forEach(b=>b.onclick=()=>{
      const j=(JS.journeys||[]).find(x=>x.id===b.dataset.rj);
      if(j)igniteJourney(j);
    });
    root.querySelectorAll('.relbtn[data-rs]').forEach(b=>b.onclick=()=>{
      const st=(JS.stages||[])[+b.dataset.rs];if(!st)return;
      const s3=$('search');if(s3){s3.value=st.name;s3.dispatchEvent(new Event('input'));}
      $('stageCards')?.scrollIntoView({behavior:'smooth',block:'start'});
    });
  };
  // 地图内浮层卡片：点击城池立即在图上看沿革
  const card=$('siteCard');
  card.innerHTML=`<span class="sclose" title="关闭">✕</span><h4>${esc(name)}</h4>`+body+`<div style="margin-top:6px"><span class="goto" id="scDetail">在下方查看完整沿革 ↓</span></div>`;
  $('linkCard')?.classList.remove('show');
  card.classList.add('show');
  bindRel(card);
  document.querySelector('#siteCard .sclose').onclick=()=>card.classList.remove('show');
  $('scDetail').onclick=()=>{$('detail').scrollIntoView({behavior:'smooth',block:'center'});};
  // 下方板块同步
  $('detail').innerHTML=`<h3>${esc(name)}</h3>`+body;
  bindRel($('detail'));
  flash('detail');
  // 高亮当前城池圆点
  document.querySelectorAll('#map svg .site-dot.active').forEach(n=>n.classList.remove('active'));
  const dot=document.querySelector(`#map svg .site-dot[data-site="${CSS.escape(name)}"]`);
  if(dot)dot.classList.add('active');
  /* V16.16：相机跟随——当前相位无此城点（如隋相查「长安」，隋都=大兴，dot 不存在）
     或城点屏幕矩形完全在 .mapbox 视口外时，把相机带到城点上。
     图上直接点城/点城名的入口点到的点必然可见，可见性判断天然通过，不移动相机。 */
  let needFocus=!dot;
  if(dot){
    const mr=document.querySelector('.mapbox').getBoundingClientRect();
    const dr=dot.getBoundingClientRect();
    needFocus=dr.right<mr.left||dr.left>mr.right||dr.bottom<mr.top||dr.top>mr.bottom;
  }
  if(needFocus)focusMap(s.lng,s.lat,5.2);
}
function flash(id){const n=$(id);n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash');}
/* 大事图钉弹卡（复用地图内卡片） */
function showEventCard(m){
  const card=$('siteCard');
  card.innerHTML=`<span class="sclose" title="关闭">✕</span><h4>${m.y<0?'公元前 '+(-m.y)+' 年':m.y+' 年'}</h4>`
    +`<div class="where">${esc(m.site||'—')}</div>`
    +`<p style="font-size:12.5px;color:var(--ink2);margin:0 0 6px">${esc(m.t)}</p>`
    +(m.src?`<div class="ev-src" style="font-size:11.5px;margin-bottom:8px">📖 ${esc(fmtSrc(m.src))}</div>`:'')
    +`<div class="hint">大事记详见侧栏「本朝大事」 · 数据 derived from 江山时序</div>`;
  $('linkCard')?.classList.remove('show');
  card.classList.add('show');
  document.querySelector('#siteCard .sclose').onclick=()=>card.classList.remove('show');
}
/* V16.43：教材短名映射——把 sources[0].book 归一到五本主教材 + 短标签 */
const BOOK_MAP={'纲要上':{s:'纲要上',c:'gangyao'},'纲要下':{s:'纲要下',c:'gangyao'},
  '选必一':{s:'选必一',c:'xuanbi1'},'选择性必修一':{s:'选必一',c:'xuanbi1'},
  '选必二':{s:'选必二',c:'xuanbi2'},'选择性必修二':{s:'选必二',c:'xuanbi2'},
  '选必三':{s:'选必三',c:'xuanbi3'},'选择性必修三':{s:'选必三',c:'xuanbi3'}};
function kBook(k){
  const ss=k.sources||[];
  for(const s of ss){const b=s.book||'';if(BOOK_MAP[b])return BOOK_MAP[b];}
  if(ss.length)return {s:'其他',c:'other'};
  return {s:'',c:''};
}
/* V16.46 分类视觉系统：色带色 + 印章篆字 + 角标。缺省墨灰。 */
const CAT_STYLE={
 '政治制度':{c:'#9e2a2b',z:'政'},'经济生活':{c:'#9c5a3c',z:'经'},'思想文化':{c:'#6b5b8a',z:'思'},
 '民族关系':{c:'#2f6b5e',z:'民'},'中外交流':{c:'#3a5a80',z:'交'},'近代变革':{c:'#b8892b',z:'近'},
 '新中国':{c:'#b53826',z:'新'},'世界史':{c:'#3f6a8f',z:'世'},'解题方法':{c:'#4a4640',z:'法'},
 '教材引文':{c:'#a67c1a',z:'引'},'选必二':{c:'#8a6d3b',z:'选'},'中外对照':{c:'#3f7a6b',z:'对'}
};
function catStyle(cat){return CAT_STYLE[cat]||{c:'#4a4640',z:'史'};}
/* V16.53：只把「能在 QUOTE_EV 词条表匹配到的引文」标成可点红字。
   匹配不到的保持普通文字——根治"假红字点了没解释"。
   QUOTE_EV 在下方顶层定义，渲染发生在 init()（脚本末尾），运行时必然已就绪。 */
function wrapQAll(s){
  return String(s||'').replace(/「([^」]{2,80})」/g,(m,q)=>{
    const hit=typeof QUOTE_EV!=='undefined'&&QUOTE_EV.some(x=>q.indexOf(x.k)>=0);
    return hit?`<span class="kquote" data-k="${esc(q)}">「${esc(q)}」</span>`:m;
  });
}
/* 知识点：按教材 + 按主题双维筛选 */
function renderFilters(){
  const cats=['全部',...new Set(KN.map(k=>k.cat))];
  $('filters').innerHTML=cats.map(c=>`<div class="fbtn${state.kfilter===c?' on':''}" data-c="${esc(c)}">${esc(c)}</div>`).join('');
  $('filters').querySelectorAll('.fbtn').forEach(n=>n.onclick=()=>{state.kfilter=n.dataset.c;renderFilters();renderCards();});
  const books=['全部','纲要上','纲要下','选必一','选必二','选必三','其他'];
  if(!books.includes(state.kbook))state.kbook='全部';
  const bf=$('bookFilters');if(bf){
    bf.innerHTML=books.map(b=>`<div class="fbtn${state.kbook===b?' on':''}" data-b="${esc(b)}">${esc(b)}</div>`).join('');
    bf.querySelectorAll('.fbtn').forEach(n=>n.onclick=()=>{state.kbook=n.dataset.b;renderFilters();renderCards();});
  }
}
/* V15.9：统一地点解析——中国城池(lng/lat) / 世界锚点(c) / @经度,纬度 直接定点 */
function siteExists(s){
  if(!s)return false;
  if(s[0]==='@')return true;
  if(JS.settlements&&JS.settlements[s])return true;
  return ((JS.world||{}).anchors||[]).some(a=>a.n===s);
}
function siteCoord(s){
  if(!s)return null;
  if(s[0]==='@'){const p=s.slice(1).split(',').map(Number);return p.length===2&&p.every(Number.isFinite)?p:null;}
  const sm=JS.settlements&&JS.settlements[s];
  if(sm){const c=sm.c||sm.coord||((sm.lng!=null&&sm.lat!=null)?[sm.lng,sm.lat]:null);return c&&c.length===2?c:null;}
  const a=((JS.world||{}).anchors||[]).find(x=>x.n===s);
  return a&&a.c&&a.c.length===2?a.c:null;
}
/* V15.9：教材出处结构化展示——教材卡到课次，引文卡保留原书子标题 */
function srcLine(k){
  const ss=k.sources||[];if(!ss.length)return '';
  if(k.sourceType==='quote'){
    const t=ss.map(s=>`${esc(s.book)}·${esc(s.loc)}`).join('；');
    return `<div class="ksrc">引文出处：${t}</div>`;
  }
  if(k.sourceType==='compare'){
    return `<div class="ksrc">来源：${esc(ss[0].book)}（${esc(ss[0].loc)}）</div>`;
  }
  const t=ss.map(s=>`${esc(s.book)}·第${s.lesson}课 ${esc(s.title)}`).join('；');
  return `<div class="ksrc">教材出处：${t}</div>`;
}
function filteredList(){
  return KN.map((k,i)=>({k,i})).filter(x=>{
    if(state.kfilter!=='全部'&&x.k.cat!==state.kfilter)return false;
    if(state.kbook&&state.kbook!=='全部'){
      const bm=(BOOK_MAP[(x.k.sources||[])[0]?.book]||{s:'其他'}).s;
      if(bm!==state.kbook)return false;
    }
    return true;
  });
}
/* V16.47 视图分发：卡片 / 大纲 / 时间轴。focus 模式在三种视图上叠加。 */
function renderCards(){
  const box=$('cards');if(!box)return;
  if(typeof starStop==='function'&&state.kview!=='star')starStop();
  box.className='cards view-'+state.kview;
  if(state.kview==='outline'){renderOutline(box);return;}
  if(state.kview==='timeline'){renderTimeline(box);return;}
  if(state.kview==='panorama'){renderPanorama(box);return;}
  if(state.kview==='star'){renderStar(box);return;}
  renderCardsCore();
}
function renderCardsCore(){
  const list=filteredList();
  const wrapQ=wrapQAll;
  $('kcount').textContent=`${list.length} / ${KN.length} 专题`;
  $('cards').innerHTML=list.map(({k,i})=>{
    const yk=eraTextToYear(k.era||k.title||'');
    const hasSite=siteExists(k.site);
    const bk=kBook(k);
    const cs=catStyle(k.cat);
    const bookBadge=bk.s?`<span class="kc-book ${bk.c}">${esc(bk.s)}</span>`:'';
    /* V15.2：要点超过 4 条的卡默认折叠，避免 50 卡把页面拉到 5600px */
    const allP=k.points||[], open=(state.kopen||new Set()).has('k'+i);
    const showP=open?allP:allP.slice(0,4), hidN=Math.max(0,allP.length-showP.length);
    /* V16.46 视觉元素：分类色带 + 篆体印章 + 角标 + 年份色带 */
    const seal=`<span class="kc-seal" style="--cat:${cs.c}" title="${esc(k.cat)}">${cs.z}</span>`;
    const corner=`<span class="kc-corner" style="--cat:${cs.c}">${esc(k.cat)}</span>`;
    const eraBand=k.era?`<span class="kc-era" style="--cat:${cs.c}">${esc(k.era)}</span>`:'';
    /* V16.46 微缩略图：有城池时画一个小地图定位标记 */
    const mini=hasSite?`<span class="kc-mini" data-site="${esc(k.site)}" title="点击在地图上定位"><svg viewBox="0 0 40 28"><path d="M4 22 Q12 6 20 14 T36 8" fill="none" stroke="var(--line)" stroke-width="1.2"/><circle cx="20" cy="14" r="3.2" fill="${cs.c}"/><circle cx="20" cy="14" r="1.2" fill="#fff"/></svg></span>`:'';
    /* V16.47：按 sourceType 用不同内容模板，打破清一色编号列表 */
    let bodyHtml;
    if(k.sourceType==='compare'){
      bodyHtml='<div class="kc-cmp">'+showP.map(s=>{
        const parts=s.split('‖');const cn=parts[0]||'',world=parts[1]||'';
        return `<div class="cmp-row2"><div class="cmp-cn">${wrapQ(cn.trim())}</div><div class="cmp-gl">${wrapQ(world.trim())}</div></div>`;
      }).join('')+'</div>';
    }else if(k.sourceType==='quote'){
      bodyHtml='<div class="kc-quotes">'+showP.map(s=>`<div class="qrow">${wrapQ(s)}</div>`).join('')+'</div>';
    }else if(k.sourceType==='method'){
      bodyHtml='<div class="kc-method">'+showP.map((s,ix)=>`<div class="mstep"><span class="mn">${ix+1}</span><div>${wrapQ(s)}</div></div>`).join('')+'</div>';
    }else{
      bodyHtml=`<ul>${showP.map(s=>`<li>${wrapQ(s)}</li>`).join('')}</ul>`;
    }
    return `<div class="kc kc-v2 kc-${k.sourceType||'textbook'} ${state.done.has('k'+i)?' done':''}" data-k="k${i}" data-cat="${esc(k.cat)}" data-site="${hasSite?esc(k.site):''}" style="--cat:${cs.c}">
    <span class="kc-topband"></span>${corner}
    <div class="kact"><button class="fav${state.fav.has('k'+i)?' on':''}" data-f="k${i}" title="收藏">${state.fav.has('k'+i)?'★':'☆'}</button><button class="done${state.done.has('k'+i)?' on':''}" data-d="k${i}" title="标记已掌握">${state.done.has('k'+i)?'✔':'○'}</button></div>
    <h3 class="kc-title" title="点击标题在地图上定位">${seal}${bookBadge}${esc(k.title)}</h3>${bodyHtml}
    ${(allP.length>4)?`<button class="kmore" data-km="k${i}">${open?'▴ 收起':`▾ 展开其余 ${hidN} 条（共 ${allP.length} 条）`}</button>`:''}
    <div class="ktag">${esc(k.cat)}${k.era?' · '+esc(k.era):''}</div>
    ${srcLine(k)}
    <div class="kc-foot">${eraBand}${mini}${(yk!=null||hasSite)?`<span class="kc-goto" data-ky="${yk!=null?yk:''}" data-ks="${hasSite?esc(k.site):''}">在地图上定位 ▸</span>`:''}</div></div>`;
  }).join('');
  /* V15.2：折叠/展开（状态存内存 Set，刷新回到默认收起） */
  $('cards').querySelectorAll('.kmore').forEach(b=>b.onclick=ev=>{
    ev.stopPropagation();
    state.kopen=state.kopen||new Set();
    const id=b.dataset.km;
    if(state.kopen.has(id))state.kopen.delete(id);else state.kopen.add(id);
    renderCards();
  });
  /* V16.0：知识点 → 地图定位 + 地点/时期联动卡（标题与"在地图上定位"均可触发） */
  const bindGoto=(n)=>{n.onclick=ev=>{
    ev.stopPropagation();
    const idx=+n.dataset.ki;
    const k=KN[idx];if(!k)return;
    /* V16.15：.kc-title 无 data-ky 属性，旧判式 undefined!=='' 为真 → +undefined=NaN
       （联动卡显示「公元NaN年」且 setPhaseByYear(NaN)）。标题点击与 goto 按钮统一行为：
       data-ky 为空/缺失时回退 eraTextToYear(k.era|k.title)，与 renderCards 的 yk 同源。 */
    const y=k.y!=null?k.y:(n.dataset.ky?+n.dataset.ky:(k.items&&k.items.length?k.items[0].y:eraTextToYear(k.era||k.title||'')));
    gotoMap({year:y,site:k.site||n.dataset.ks||null,
      title:k.title,era:k.era,place:k.site||'按时期定位',sources:k.sources,sourceType:k.sourceType,kIdx:idx});
  };};
  $('cards').querySelectorAll('.kc-goto').forEach((n,i)=>{n.dataset.ki=list[i].i;bindGoto(n);});
  /* V16.49：标题点击 = 打开放大阅读层（不再跳地图；地图联动只走定位按钮/微缩图） */
  $('cards').querySelectorAll('.kc-title').forEach(n=>{
    n.title='点击放大阅读';n.classList.remove('kc-title-goto');
    n.onclick=ev=>{ev.stopPropagation();openReader(+n.closest('.kc').dataset.k.slice(1));};
  });
  /* V16.46 微缩略图点击 = 复用同一 goto 逻辑定位到该城池 */
  $('cards').querySelectorAll('.kc-mini').forEach(n=>{
    const card=n.closest('.kc'), idx=+card.dataset.k.slice(1);n.dataset.ki=idx;bindGoto(n);
  });
  /* V16.46 地图↔知识联动：悬停卡片在地图上打一个脉冲光环。
     用 #mapOverlay（独立 SVG，viewBox 1520×840，不进 renderMap 重建），按城池坐标 proj 定位，
     不依赖 site-dot 节点名（卡片 site 可能是别名如"西安"而地图节点是"咸阳"），也不碰位图拖动。 */
  const hlSite=(site,on)=>{
    const ov=document.getElementById('mapOverlay');if(!ov)return;
    let halo=document.getElementById('kbHalo');
    if(!on){if(halo)halo.remove();return;}
    const coord=siteCoord(site);if(!coord)return;
    const [x,y]=proj(coord[0],coord[1]);
    if(!halo){
      halo=document.createElementNS('http://www.w3.org/2000/svg','g');
      halo.id='kbHalo';halo.setAttribute('pointer-events','none');
      halo.innerHTML='<circle class="kb-ring" r="14"/><circle class="kb-core" r="3.5"/>';
      ov.appendChild(halo);
    }
    halo.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);
  };
  $('cards').querySelectorAll('.kc[data-site]').forEach(card=>{
    card.addEventListener('mouseenter',()=>hlSite(card.dataset.site,true));
    card.addEventListener('mouseleave',()=>hlSite(card.dataset.site,false));
  });
  $('cards').querySelectorAll('.fav').forEach(b=>b.onclick=()=>toggleSet(state.fav,'ht_fav',b.dataset.f));
  $('cards').querySelectorAll('.done').forEach(b=>b.onclick=()=>toggleSet(state.done,'ht_done',b.dataset.d));
  $('cards').onclick=ev=>{
    const qn=ev.target.closest('.kquote');if(qn){showQuotePop(qn);return;}
    if(ev.target.closest('button,.kc-goto,.kc-mini,.kc-title'))return;
    const card=ev.target.closest('.kc');if(card){const idx=+card.dataset.k.slice(1);if(!isNaN(idx))openReader(idx);}
  };
}
/* V16.47 视图切换器初始化 + 聚焦模式 */
function initViewSwitch(){
  const sw=$('viewSwitch');if(!sw)return;
  const paint=()=>sw.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===state.kview));
  paint();
  sw.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    state.kview=b.dataset.v;store('ht_kview',state.kview);
    state.kfocus=null;paint();renderCards();
  });
  /* Esc 退出聚焦 */
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&state.kfocus!=null){state.kfocus=null;
      document.querySelectorAll('.cards .kf-dim,.cards .kf-on').forEach(n=>n.classList.remove('kf-dim','kf-on'));
      const h=$('kviewHint');if(h)h.textContent='点标题放大阅读 · Esc 退出';}
  });
  /* V16.49 字号调节：3档，持久化 */
  const FONTS=[{s:.9,n:'小'},{s:1,n:'中'},{s:1.18,n:'大'},{s:1.38,n:'特大'}];
  let fi=Math.max(0,Math.min(3,+(store('ht_font')??1)));
  const applyFont=()=>{
    const f=FONTS[fi],r=document.documentElement.style;
    r.setProperty('--kc-scale',f.s);r.setProperty('--rf',(19*f.s)+'px');
    const lab=$('fontLvl');if(lab)lab.textContent=f.n;store('ht_font',fi);
  };
  applyFont();
  const fdn=$('fontDown'),fup=$('fontUp');
  if(fdn)fdn.onclick=()=>{fi=Math.max(0,fi-1);applyFont();};
  if(fup)fup.onclick=()=>{fi=Math.min(3,fi+1);applyFont();};
  /* V16.49 主题切换：宣纸/夜览 */
  const applyTheme=()=>{
    const night=store('ht_theme')==='night';
    document.body.classList.toggle('night',night);
    if(typeof STAR!=='undefined')STAR.cork=null;  /* 夜览切换重画软木底 */
    const tb=$('themeBtn');if(tb)tb.textContent=night?'☀ 宣纸':'🌙 夜览';
  };
  applyTheme();
  const themeBtn=$('themeBtn');
  if(themeBtn)themeBtn.onclick=()=>{store('ht_theme',document.body.classList.contains('night')?'paper':'night');applyTheme();};
}
/* V16.47 聚焦模式：点卡片标题外的区域进入，其余淡化 */
function toggleFocus(card){
  const box=$('cards');if(!box)return;
  const on=state.kfocus!==card.dataset.k;
  box.querySelectorAll('.kc,.ol-row,.tl-item').forEach(n=>n.classList.remove('kf-dim','kf-on'));
  if(!on){state.kfocus=null;
    const h=$('kviewHint');if(h)h.textContent='点标题放大阅读 · Esc 退出';return;}
  state.kfocus=card.dataset.k;
  box.querySelectorAll('.kc,.ol-row,.tl-item').forEach(n=>{
    n.classList.add(n===card?'kf-on':'kf-dim');
  });
  /* 聚焦时顺带打开放大阅读层 */
  const idx=+card.dataset.k.slice(1);if(!isNaN(idx)){openReader(idx);state.kfocus=null;
    box.querySelectorAll('.kc,.ol-row,.tl-item').forEach(n=>n.classList.remove('kf-dim','kf-on'));}
  const hint=$('kviewHint');if(hint)hint.textContent='聚焦中 · 点卡片或按 Esc 退出';
}
/* V16.47 大纲视图：按教材分组的紧凑行，点击行展开要点（信息密度高，一屏看全局） */
function renderOutline(box){
  const list=filteredList();
  $('kcount').textContent=`${list.length} / ${KN.length} 专题 · 大纲`;
  const groups={};
  list.forEach(x=>{const b=kBook(x.k).s||'未标注';(groups[b]=groups[b]||[]).push(x);});
  const wrapQ=wrapQAll;
  box.innerHTML=Object.entries(groups).map(([b,items])=>{
    const cs=catStyle(items[0].k.cat);
    return `<div class="ol-group" style="--cat:${cs.c}">
      <div class="ol-gh"><span class="ol-gname">${esc(b)}</span><span class="ol-gn">${items.length} 条</span></div>
      ${items.map(({k,i})=>`<div class="ol-row" data-k="k${i}">
        <span class="ol-idx">${String(i+1).padStart(2,'0')}</span>
        <span class="ol-title">${esc(k.title)}</span>
        <span class="ol-era">${esc(k.era||'')}</span>
        <span class="ol-cat" style="--cat:${catStyle(k.cat).c}">${esc(k.cat)}</span>
        <div class="ol-body">${(k.points||[]).map(s=>`<div class="ol-pt">${wrapQ(s)}</div>`).join('')}${srcLine(k)}</div>
      </div>`).join('')}
    </div>`;
  }).join('');
  box.querySelectorAll('.ol-row').forEach(r=>r.onclick=ev=>{
    if(ev.target.closest('.kquote'))return;
    r.classList.toggle('open');
  });
  box.onclick=ev=>{const qn=ev.target.closest('.kquote');if(qn)showQuotePop(qn);};
}
/* V16.47 时间轴视图：按 eraTextToYear 排年份，纵向时间线与地图年份呼应 */
function renderTimeline(box){
  const list=filteredList().map(x=>({...x,y:eraTextToYear(x.k.era||x.k.title)})).sort((a,b)=>(a.y??9999)-(b.y??9999));
  $('kcount').textContent=`${list.length} / ${KN.length} 专题 · 时间轴`;
  const wrapQ=wrapQAll;
  box.innerHTML=`<div class="tl-line"></div>${list.map(({k,i,y})=>{
    const cs=catStyle(k.cat);
    /* 宽泛 era（先秦/古代/远古等）没有精确年份，用 era 原文，避免都挤成"前300" */
    const era=k.era||'';
    const vague=/先秦|古代|远古|史前|上古|当代|至今|—/.test(era);
    const yl=vague?esc(era):(y==null?'—':(y<0?'前'+(-y):String(y)));
    return `<div class="tl-item${vague?' tl-vague':''}" data-k="k${i}" style="--cat:${cs.c}">
      <div class="tl-year" title="${esc(era)}">${yl}</div><div class="tl-node"></div>
      <div class="tl-card">
        <div class="tl-h"><span class="kc-seal" style="--cat:${cs.c}">${cs.z}</span><b>${esc(k.title)}</b><span class="tl-cat">${esc(k.cat)}</span></div>
        <ul>${(k.points||[]).map(s=>`<li>${wrapQ(s)}</li>`).join('')}</ul>
        <div class="tl-src">${srcLine(k)}</div>
      </div></div>`;
  }).join('')}`;
  box.onclick=ev=>{const qn=ev.target.closest('.kquote');if(qn){showQuotePop(qn);return;}
    const item=ev.target.closest('.tl-item');if(item){const idx=+item.dataset.k.slice(1),k=KN[idx];
      const y=eraTextToYear(k.era||k.title);if(y!=null){gotoMap({year:y,site:k.site||null,title:k.title,era:k.era,place:k.site||'按时期定位',sources:k.sources,sourceType:k.sourceType,kIdx:idx});}}};
}
/* ===== V16.48 知识全景画布（Canvas 引擎，参考 grand-timeline 的视野裁剪/缓存/锚点缩放） =====
   技术要点：①视野裁剪只画可见行与年份 ②ImageData 缓存让 hover 零重绘 ③滚轮以鼠标为锚点缩放
   美学：宣纸底 + 朱砂/靛青/青绿分类色 + 篆体印章，保持史册厚重感，不用粒子等花哨装饰。 */
const PANO={c0:-1000,c1:2020,r0:0,r1:0,canvas:null,ctx:null,cache:null,rows:[],hover:-1,raf:0,HH:74,ROW:34};
function panoInitRows(){
  PANO.rows=filteredList().map(({k,i})=>({k,i,y:eraTextToYear(k.era||k.title)}));
  PANO.r0=0;PANO.r1=Math.min(PANO.rows.length,Math.max(10,Math.floor((($('cards')?.clientHeight||560)-PANO.HH)/PANO.ROW)));
}
function panoRender(){
  const c=PANO.canvas,ctx=PANO.ctx;if(!c||!ctx)return;
  const W=c.clientWidth,H=c.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
  if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);
  /* 宣纸底 */
  ctx.fillStyle='#f4ecd8';ctx.fillRect(0,0,W,H);
  const {c0,c1,r0,r1,HH,ROW}=PANO;
  const vx=(W)/(c1-c0), vy=(H-HH)/Math.max(.001,(r1-r0));
  /* 朝代刻度带（顶部） */
  const dyns=[['先秦',-221],['秦',-221],['汉',-206],['魏晋',220],['南北朝',420],['隋',581],['唐',618],['宋',960],['元',1271],['明',1368],['清',1644],['近代',1840],['现代',1919],['当代',1949]];
  ctx.fillStyle='rgba(158,42,43,.06)';ctx.fillRect(0,0,W,HH);
  ctx.strokeStyle='rgba(201,184,150,.9)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(0,HH);ctx.lineTo(W,HH);ctx.stroke();
  ctx.font='11px "Songti SC",serif';ctx.textBaseline='top';
  dyns.forEach(([t,y])=>{const x=(y-c0)*vx;if(x<-40||x>W+10)return;
    ctx.fillStyle='#9e2a2b';ctx.fillText(t,Math.max(2,x+2),4);
    ctx.strokeStyle='rgba(158,42,43,.28)';ctx.beginPath();ctx.moveTo(x,20);ctx.lineTo(x,HH);ctx.stroke();});
  /* 年份刻度 */
  ctx.font='10px "Songti SC",serif';ctx.fillStyle='#9a8768';
  const step=c1-c0>1800?200:(c1-c0>900?100:50);
  for(let y=Math.ceil(c0/step)*step;y<c1;y+=step){const x=(y-c0)*vx;
    if(x<0||x>W)continue;ctx.fillText(y<0?'前'+(-y):String(y),x+2,54);}
  /* 视野裁剪：只画可见行 */
  const rStart=Math.max(0,Math.floor(r0)),rEnd=Math.min(PANO.rows.length,Math.ceil(r1));
  ctx.textBaseline='middle';
  for(let r=rStart;r<rEnd;r++){
    const row=PANO.rows[r];if(!row)continue;
    const yy=HH+(r-r0)*ROW;if(yy+ROW<HH||yy>H)continue;
    const cs=catStyle(row.k.cat),c=cs.c,hl=(r===PANO.hover);
    /* 行底纹 */
    ctx.fillStyle=r%2?'rgba(255,253,247,.28)':'rgba(255,253,247,.55)';ctx.fillRect(0,yy,W,ROW-1);
    /* 知识条：按年份画一个可辨识的色块（无年份的画在左侧"待考"区） */
    const yv=row.y;
    const bx=yv==null?4:(yv-c0)*vx;
    const bw=yv==null?46:Math.max(6,Math.min(W-bx,26));
    if(bx<W&&bx+bw>0){
      ctx.fillStyle=c;ctx.globalAlpha=hl?1:.78;
      ctx.fillRect(bx,yy+7,bw,ROW-15);ctx.globalAlpha=1;
      if(hl){ctx.strokeStyle='#ffd966';ctx.lineWidth=2;ctx.strokeRect(bx-1,yy+6,bw+2,ROW-13);}
    }
    /* 篆体印章 */
    ctx.fillStyle=c;ctx.font='bold 13px "Songti SC",serif';
    ctx.fillText(cs.z,Math.max(2,bx+bw+6),yy+ROW/2);
    /* 标题（跟随色块右侧，视野内才画） */
    const tx=bx+bw+26;
    if(tx<W-6){ctx.fillStyle=hl?'#9e2a2b':'#3b2d20';ctx.font=(hl?'bold ':'')+'12px "Kaiti SC","KaiTi",serif';
      const title=row.k.title.length>26?row.k.title.slice(0,25)+'…':row.k.title;
      ctx.fillText(title,tx,yy+ROW/2);}
    /* 年份文字 */
    if(yv!=null&&bx>W-90){ctx.fillStyle='#9a8768';ctx.font='10px sans-serif';
      ctx.fillText(yv<0?'前'+(-yv):String(yv),W-52,yy+ROW/2);}
  }
  /* 左侧行号刻度 */
  ctx.fillStyle='rgba(154,135,104,.55)';ctx.font='9px sans-serif';
  for(let r=rStart;r<rEnd;r++){const yy=HH+(r-r0)*ROW;if(yy<HH||yy>H)continue;
    ctx.fillText(String(PANO.rows[r].i+1).padStart(3,'0'),2,yy+8);}
}
function panoCache(){
  /* 缓存必须是「无 hover」的干净底图，否则高亮会烙进缓存残留 */
  const h=PANO.hover;PANO.hover=-1;panoRender();
  try{PANO.cache=PANO.ctx.getImageData(0,0,PANO.canvas.width,PANO.canvas.height);}catch(e){PANO.cache=null;}
  PANO.hover=h;
}
function panoSchedule(){if(PANO.raf)return;PANO.raf=requestAnimationFrame(()=>{PANO.raf=0;panoRender();});}
function renderPanorama(box){
  $('kcount').textContent=`${filteredList().length} / ${KN.length} 专题 · 全景画布`;
  box.className='cards view-panorama';
  box.innerHTML=`<div class="pano-wrap"><canvas id="panoCanvas" aria-label="历史知识全景画布：拖拽平移，滚轮缩放"></canvas>
    <div class="pano-hud"><span class="pano-t">史册全景 · ${filteredList().length} 条</span>
      <span class="pano-tip">拖拽平移 · 滚轮以指针为中心缩放 · 点击查看知识点</span>
      <button id="panoReset" title="复位视野">⟲ 复位</button></div>
    <div id="panoTip" class="pano-tipbox"></div></div>`;
  PANO.canvas=$('panoCanvas');PANO.ctx=PANO.canvas.getContext('2d',{alpha:false});
  panoInitRows();PANO.c0=-1000;PANO.c1=2020;PANO.hover=-1;
  /* 首帧 */
  requestAnimationFrame(()=>{panoRender();panoCache();});
  const c=PANO.canvas;
  /* 拖拽平移（性能：只重绘，不重建 DOM） */
  let dragging=false,lastX=0,lastY=0,panoMoved=0;
  c.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;panoMoved=0;PANO.hover=-1;
    const tip=$('panoTip');if(tip)tip.style.display='none';c.setPointerCapture(e.pointerId);c.classList.add('grabbing');});
  c.addEventListener('pointermove',e=>{
    const rect=c.getBoundingClientRect(),mx=e.clientX-rect.left,my=e.clientY-rect.top;
    if(dragging){
      if(Math.abs(e.clientX-lastX)+Math.abs(e.clientY-lastY)>2)panoMoved=1;  /* 标记发生过拖拽 */
      const vx=rect.width/(PANO.c1-PANO.c0),vy=(rect.height-PANO.HH)/Math.max(.001,(PANO.r1-PANO.r0));
      const dx=(e.clientX-lastX)/vx,dy=(e.clientY-lastY)/vy;
      PANO.c0-=dx;PANO.c1-=dx;PANO.r0=Math.max(0,PANO.r0-dy);PANO.r1=PANO.r0+(PANO.r1-PANO.r0);
      lastX=e.clientX;lastY=e.clientY;panoSchedule();return;
    }
    /* hover：缓存恢复 + 只画高亮行，零全量重绘（性能工程核心） */
    const r=Math.floor(PANO.r0+(my-PANO.HH)/PANO.ROW);
    if(r>=0&&r<PANO.rows.length&&r!==PANO.hover){
      if(PANO.cache){PANO.ctx.putImageData(PANO.cache,0,0);
        const yy=PANO.HH+(r-PANO.r0)*PANO.ROW;
        PANO.ctx.fillStyle='rgba(255,217,102,.22)';PANO.ctx.fillRect(0,yy,rect.width,PANO.ROW-1);
        PANO.ctx.fillStyle='#9e2a2b';PANO.ctx.fillRect(0,yy,3,PANO.ROW-1);}
      else panoSchedule();
      PANO.hover=r;
      const row=PANO.rows[r],tip=$('panoTip');
      if(tip){tip.style.display='block';tip.style.left=Math.min(mx+14,rect.width-250)+'px';tip.style.top=Math.min(my+10,rect.height-90)+'px';
        tip.innerHTML=`<b>${esc(row.k.title)}</b><span>${esc(row.k.cat)} · ${esc(row.k.era||'年代待考')}</span>`;}
    }else if(r<0||r>=PANO.rows.length){PANO.hover=-1;const tip=$('panoTip');if(tip)tip.style.display='none';}
  });
  const endDrag=e=>{if(!dragging)return;dragging=false;c.classList.remove('grabbing');panoRender();panoCache();};
  c.addEventListener('pointerup',endDrag);c.addEventListener('pointercancel',endDrag);
  c.addEventListener('pointerleave',()=>{const tip=$('panoTip');if(tip)tip.style.display='none';PANO.hover=-1;panoSchedule();});
  /* 滚轮以鼠标为锚点缩放 */
  c.addEventListener('wheel',e=>{
    e.preventDefault();const rect=c.getBoundingClientRect(),mx=e.clientX-rect.left,my=e.clientY-rect.top;
    const {c0,c1,r0,r1,HH,ROW}=PANO;
    const vx=rect.width/(c1-c0),vy=(rect.height-HH)/Math.max(.001,(r1-r0));
    const cAt=c0+mx/vx,rAt=r0+(my-HH)/vy;
    const factor=e.deltaY>0?1.16:1/1.16;
    let nw=(c1-c0)*factor,nh=(r1-r0)*factor;
    if(nw<40)nw=40;if(nw>4000)nw=4000;
    if(nh<3)nh=3;if(nh>PANO.rows.length)nh=PANO.rows.length;
    const f0=mx/rect.width,f1=(my-HH)/Math.max(1,rect.height-HH);
    PANO.c0=Math.max(-1100,Math.min(2050-nw,cAt-nw*f0));PANO.c1=PANO.c0+nw;
    PANO.r0=Math.max(0,Math.min(PANO.rows.length-nh,rAt-nh*f1));PANO.r1=PANO.r0+nh;
    panoRender();panoCache();
  },{passive:false});
  /* 点击 → 跳地图并联动（V16.53：拖拽过就不跳，滑动不再误触跳地图） */
  c.addEventListener('click',e=>{
    if(dragging||panoMoved){panoMoved=0;return;}
    const rect=c.getBoundingClientRect(),my=e.clientY-rect.top;
    const r=Math.floor(PANO.r0+(my-PANO.HH)/PANO.ROW);if(r<0||r>=PANO.rows.length)return;
    const row=PANO.rows[r],k=row.k;
    gotoMap({year:row.y,site:k.site||null,title:k.title,era:k.era,place:k.site||'按时期定位',sources:k.sources,sourceType:k.sourceType,kIdx:row.i});
    document.getElementById('map')?.scrollIntoView({behavior:'smooth',block:'center'});
  });
  $('panoReset').onclick=()=>{PANO.c0=-1000;PANO.c1=2020;panoInitRows();panoRender();panoCache();};
  window.addEventListener('resize',()=>{if(state.kview==='panorama'){panoRender();panoCache();}},{once:true});
}
/* ===== V16.49 知识星图：力导向关系网络（Canvas，帧缓存 + rAF 节流） =====
   节点=101条知识，边=同cat或相近era。力：同类聚团引力 + 节点斥力 + 向心。拖拽/缩放/点击。 */
/* ===== V16.54 线索板重做：分区档案墙（弃用力导向散点） =====
   12 个分类 = 12 个档案区，区内便签网格整齐排列；便签放大到可读标题+摘要；
   静态布局（不再乱飘），只保留拖拽/缩放手感；点便签原地展开详情卡。 */
const STAR={nodes:[],zones:[],W:0,H:0,zoom:1,pan:{x:0,y:0},drag:null,hover:-1,raf:0,timer:0,cats:[],
  worldW:0,worldH:0,CW:126,CH:62,detail:-1};
function starBuild(){
  const list=filteredList();
  const byCat={};list.forEach(x=>{(byCat[x.k.cat]=byCat[x.k.cat]||[]).push(x);});
  const cats=Object.keys(byCat);STAR.cats=cats;
  const {CW,CH}=STAR,gapX=14,gapY=12,pad=20,hdr=44,zcols=3,zgap=30,cardCols=4;
  const zw=pad*2+cardCols*CW+(cardCols-1)*gapX;
  STAR.zones=[];STAR.nodes=[];
  let zx=0,zy=0,rowH=0,col=0;
  cats.forEach((cat,ci)=>{
    const items=byCat[cat];
    const rows=Math.ceil(items.length/cardCols);
    const zh=hdr+pad*2+rows*CH+(rows-1)*gapY;
    if(col>=zcols){col=0;zx=0;zy+=rowH+zgap;rowH=0;}
    const z={x:zx,y:zy,w:zw,h:zh,cat,ci,cs:catStyle(cat),n:items.length};
    STAR.zones.push(z);
    items.forEach((it,k)=>{
      const r=Math.floor(k/cardCols),c=k%cardCols;
      STAR.nodes.push({i:it.i,k:it.k,cat,ci,x:zx+pad+c*(CW+gapX)+CW/2,
        y:zy+hdr+pad+r*(CH+gapY)+CH/2,rot:(Math.random()-.5)*.05});
    });
    zx+=zw+zgap;col++;rowH=Math.max(rowH,zh);
  });
  STAR.worldW=Math.max(zx-zgap,zw);
  STAR.worldH=zy+rowH;
  STAR.detail=-1;
  hideStarDetail();
}
/* 静态布局：不再有力导向动画，接口保留空实现兼容旧调用 */
function starTick(){}
/* V16.50 软木背景：生成一次缓存，避免每帧画噪点 */
/* 软木背景：暗角 + 细木纹 + 颗粒，生成一次缓存 */
/* 宣纸底：与整站同色调（日间宣纸/夜览墨底），细纤维纹 + 柔和暗角，生成一次缓存 */
function starCork(){
  if(STAR.cork&&STAR.corkNight===document.body.classList.contains('night'))return STAR.cork;
  const c=document.createElement('canvas');c.width=Math.max(1,STAR.W);c.height=Math.max(1,STAR.H);
  const x=c.getContext('2d'),night=document.body.classList.contains('night');
  const W=c.width,H=c.height;
  /* 底：日间宣纸 ece0c4（略深于纸 f4ecd8，让便签浮起），夜览墨 16151a */
  x.fillStyle=night?'#16151a':'#ece0c4';x.fillRect(0,0,W,H);
  /* 宣纸纤维：细密低对比横纹 */
  for(let i=0;i<Math.ceil(H/5);i++){
    x.fillStyle=night?`rgba(224,178,76,${.010+Math.random()*.014})`:`rgba(120,95,60,${.016+Math.random()*.026})`;
    x.fillRect(0,i*5,W,1+Math.random()*1.5);
  }
  /* 纸纤维颗粒 */
  for(let i=0;i<W*H/110;i++){
    const px=Math.random()*W,py=Math.random()*H,s=.4+Math.random()*1.6;
    x.fillStyle=night?`rgba(224,178,76,${Math.random()*.05})`:`rgba(120,90,55,${Math.random()*.09})`;
    x.fillRect(px,py,s,s);
  }
  /* 柔和暗角：视线聚焦中央，不抢内容 */
  const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.72);
  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(1,night?'rgba(0,0,0,.42)':'rgba(90,60,30,.15)');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  STAR.cork=c;STAR.corkNight=night;return c;
}
function starDraw(){
  const cv=document.getElementById('starCanvas');if(!cv)return;const ctx=cv.getContext('2d');
  const dpr=Math.min(devicePixelRatio||1,2);
  if(cv.width!==Math.round(cv.clientWidth*dpr)||cv.height!==Math.round(cv.clientHeight*dpr)){
    cv.width=Math.round(cv.clientWidth*dpr);cv.height=Math.round(cv.clientHeight*dpr);STAR.cork=null;}
  STAR.W=cv.clientWidth;STAR.H=cv.clientHeight;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.drawImage(starCork(),0,0,STAR.W,STAR.H);
  const {zoom,pan}=STAR,night=document.body.classList.contains('night');
  ctx.save();ctx.translate(pan.x,pan.y);ctx.scale(zoom,zoom);
  const {CW,CH}=STAR;
  /* 档案区：底板柔和投影 + 档案夹标题牌（金属环 + 中文卷号） */
  STAR.zones.forEach(z=>{
    ctx.fillStyle=night?'rgba(0,0,0,.30)':'rgba(90,60,30,.13)';
    ctx.fillRect(z.x+4,z.y+5,z.w,z.h);
    ctx.fillStyle=night?'rgba(58,54,64,.42)':'rgba(250,244,226,.44)';
    ctx.fillRect(z.x,z.y,z.w,z.h);
    ctx.strokeStyle=night?'rgba(224,178,76,.24)':'rgba(90,70,40,.26)';ctx.lineWidth=1/zoom;
    ctx.strokeRect(z.x,z.y,z.w,z.h);
    /* 标题牌：分类色 + 金色细边 */
    const c=z.cs.c,h=hdrH();
    ctx.fillStyle=c;ctx.fillRect(z.x,z.y,z.w,h);
    ctx.fillStyle=night?'rgba(224,178,76,.55)':'rgba(166,124,26,.55)';
    ctx.fillRect(z.x,z.y+h-2,z.w,2);
    /* 金属夹环（两个小环） */
    [z.x+16,z.x+30].forEach(cx=>{
      ctx.beginPath();ctx.arc(cx,z.y+h/2,5/zoom,0,Math.PI*2);
      ctx.fillStyle='rgba(255,255,255,.26)';ctx.fill();
      ctx.strokeStyle='rgba(60,40,20,.35)';ctx.lineWidth=1/zoom;ctx.stroke();
      ctx.beginPath();ctx.arc(cx,z.y+h/2-1/zoom,2/zoom,0,Math.PI*2);
      ctx.fillStyle='rgba(90,70,50,.5)';ctx.fill();
    });
    ctx.fillStyle='#f7f1df';ctx.font='bold 15px "Songti SC",serif';ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.fillText(z.cs.z,z.x+44,h/2+z.y);
    ctx.font='13px "Kaiti SC","KaiTi",serif';ctx.fillText(z.cat,z.x+66,h/2+z.y);
    ctx.textAlign='right';ctx.font='11px "Kaiti SC","KaiTi",serif';
    ctx.fillStyle='rgba(247,241,223,.85)';
    const CN=['一','二','三','四','五','六','七','八','九','十','十一','十二'];
    ctx.fillText('卷'+(CN[z.ci]||(z.ci+1))+' · '+z.n+'条',z.x+z.w-12,h/2+z.y);
  });
  /* 同区便签淡朱砂线（区内串联） */
  STAR.zones.forEach(z=>{
    const ids=STAR.nodes.filter(n=>n.ci===z.ci);
    if(ids.length<2)return;
    ctx.strokeStyle='rgba(158,42,43,.24)';ctx.lineWidth=1/zoom;
    for(let k=1;k<ids.length;k++){
      const a=ids[k-1],b=ids[k];
      ctx.beginPath();ctx.moveTo(a.x,a.y+CH/2);
      ctx.quadraticCurveTo((a.x+b.x)/2,Math.max(a.y,b.y)+CH/2+10,b.x,b.y+CH/2);
      ctx.stroke();
    }
  });
  /* 便签：柔和投影 + 横线纸纹 + 胶带 + 折角 + 朱砂图钉 + 精致排版 */
  STAR.nodes.forEach((n,idx)=>{
    const cs=catStyle(n.cat),c=cs.c,hov=idx===STAR.hover,sel=idx===STAR.detail;
    ctx.save();ctx.translate(n.x,n.y);ctx.rotate(n.rot||0);
    if(hov||sel)ctx.scale(1.05,1.05);
    const w=CW,h=CH,x=-w/2,y=-h/2;
    /* 柔和投影两层 */
    ctx.fillStyle='rgba(0,0,0,.10)';ctx.fillRect(x+4,y+5,w,h);
    ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x+2,y+3,w,h);
    /* 宣纸片 */
    ctx.fillStyle=sel?'#fffcf2':'#faf5e6';ctx.fillRect(x,y,w,h);
    /* 横线纸纹 */
    ctx.strokeStyle='rgba(120,95,60,.09)';ctx.lineWidth=.6/zoom;
    for(let ly=y+22;ly<y+h-4;ly+=13){ctx.beginPath();ctx.moveTo(x+6,ly);ctx.lineTo(x+w-6,ly);ctx.stroke();}
    ctx.strokeStyle=sel?c:'rgba(90,70,40,.30)';ctx.lineWidth=(sel?1.6:.7)/zoom;ctx.strokeRect(x,y,w,h);
    /* 折角 + 折痕 */
    ctx.beginPath();ctx.moveTo(x+w-13,y+h);ctx.lineTo(x+w,y+h-13);ctx.lineTo(x+w,y+h);ctx.closePath();
    ctx.fillStyle='rgba(200,180,140,.62)';ctx.fill();
    ctx.strokeStyle='rgba(90,70,40,.22)';ctx.lineWidth=.5/zoom;ctx.stroke();
    /* 顶部胶带（宣纸色半透明） */
    ctx.save();ctx.translate(x+w/2,y+3);ctx.rotate(-.06);
    ctx.fillStyle='rgba(244,236,216,.70)';ctx.fillRect(-17/zoom,-6/zoom,34/zoom,11/zoom);
    ctx.strokeStyle='rgba(120,95,60,.14)';ctx.lineWidth=.5/zoom;
    ctx.strokeRect(-17/zoom,-6/zoom,34/zoom,11/zoom);
    ctx.restore();
    /* 左侧分类色条 */
    ctx.fillStyle=c;ctx.fillRect(x,y,3.5,h);
    /* 标题（墨色） */
    ctx.fillStyle='#3b2d20';ctx.font='bold 12px "Kaiti SC","KaiTi",serif';ctx.textAlign='left';ctx.textBaseline='middle';
    const title=n.k.title.replace(/^专题\d+·?/,'');
    ctx.fillText(title.length>11?title.slice(0,10)+'…':title,x+9,y+20);
    /* 要点摘要 */
    const p0=(n.k.points||[])[0]||'';
    if(p0){ctx.fillStyle='#6b5a44';ctx.font='10px "Kaiti SC","KaiTi",serif';
      const s=p0.length>17?p0.slice(0,16)+'…':p0;ctx.fillText(s,x+9,y+40);}
    /* 时期小标（朱砂淡底签，呼应整站） */
    if(n.k.era){ctx.font='9px "Kaiti SC","KaiTi",serif';const era=n.k.era.slice(0,9),ew=ctx.measureText(era).width;
      ctx.fillStyle='rgba(158,42,43,.09)';ctx.fillRect(x+8,y+h-17,ew+8,13);
      ctx.fillStyle='#9e2a2b';ctx.fillText(era,x+12,y+h-10);}
    /* 朱砂图钉：投影环 + 主体 + 高光 */
    ctx.beginPath();ctx.arc(x+w-9,y+9,4.2/zoom,0,Math.PI*2);
    ctx.fillStyle='rgba(0,0,0,.16)';ctx.fill();
    ctx.beginPath();ctx.arc(x+w-9,y+8,3.3/zoom,0,Math.PI*2);
    ctx.fillStyle=hov||sel?'#e0b24c':'#9e2a2b';ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=.6/zoom;ctx.stroke();
    ctx.beginPath();ctx.arc(x+w-10,y+7,1.1/zoom,0,Math.PI*2);
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.fill();
    ctx.restore();
  });
  ctx.restore();
  /* 板边印章：中文，呼应整站篆刻风 */
  ctx.save();ctx.textAlign='right';ctx.textBaseline='top';
  ctx.font='bold 14px "Kaiti SC","KaiTi",serif';
  ctx.fillStyle=night?'rgba(224,178,76,.6)':'rgba(158,42,43,.5)';
  const stamp='史册 · 知识档案';
  ctx.fillText(stamp,STAR.W-16,12);
  ctx.strokeStyle=night?'rgba(224,178,76,.35)':'rgba(158,42,43,.3)';ctx.lineWidth=1;
  const tw=ctx.measureText(stamp).width;
  ctx.strokeRect(STAR.W-16-tw-9,8,tw+18,21);
  ctx.restore();
}
function hdrH(){return 44;}
function starLoop(){
  if(state.kview!=='star')return;
  starDraw();  /* 静态布局：仅响应交互重绘，无持续动画 */
  STAR.timer=window.setTimeout(()=>{STAR.raf=requestAnimationFrame(starLoop);},90);
}
function starStop(){if(STAR.timer)clearTimeout(STAR.timer);if(STAR.raf)cancelAnimationFrame(STAR.raf);STAR.timer=0;STAR.raf=0;}
/* 便签矩形命中（倒序取上层） */
function starHit(x,y){
  const {CW,CH}=STAR;
  for(let i=STAR.nodes.length-1;i>=0;i--){const n=STAR.nodes[i];
    if(Math.abs(x-n.x)<CW/2&&Math.abs(y-n.y)<CH/2)return i;}
  return -1;
}
/* V16.54 原地详情卡：点便签就地展开，不跳阅读层 */
function hideStarDetail(){
  const d=document.getElementById('starDetail');if(d)d.style.display='none';
  STAR.detail=-1;
}
function showStarDetail(ix){
  const wrap=document.querySelector('.star-wrap');if(!wrap)return;
  let d=document.getElementById('starDetail');
  if(!d){d=document.createElement('div');d.id='starDetail';d.className='star-detail';wrap.appendChild(d);}
  const n=STAR.nodes[ix],k=n.k,cs=catStyle(k.cat);
  d.style.setProperty('--cat',cs.c);
  d.innerHTML=`<div class="sd-hd"><span class="sd-seal" style="--cat:${cs.c}">${cs.z}</span>
      <span class="sd-cat">${esc(k.cat)}${k.era?' · '+esc(k.era):''}</span>
      <button class="sd-close" title="关闭">✕</button></div>
    <h4 class="sd-title">${esc(k.title)}</h4>
    <ol class="sd-body">${(k.points||[]).map(s=>`<li>${wrapQAll(s)}</li>`).join('')}</ol>
    <div class="sd-src">${srcLine(k)}</div>
    <div class="sd-foot"><button class="sd-read">📖 全文阅读</button><button class="sd-map">在地图上定位 ▸</button></div>`;
  d.style.display='block';
  /* 定位：优先放便签右侧，空间不够放下方；夹在画布内 */
  const cv=$('starCanvas'),r=cv.getBoundingClientRect();
  const sx=n.x*STAR.zoom+STAR.pan.x,sy=n.y*STAR.zoom+STAR.pan.y;
  const dw=d.offsetWidth,dh=d.offsetHeight;
  let left=sx+STAR.CW/2*STAR.zoom+10;
  if(left+dw>r.width-8)left=sx-dw-STAR.CW/2*STAR.zoom-10;
  if(left<8)left=8;
  let top=sy-dh/2;
  if(top<8)top=8;
  if(top+dh>r.height-8)top=Math.max(8,r.height-dh-8);
  d.style.left=Math.round(left)+'px';d.style.top=Math.round(top)+'px';
  d.querySelector('.sd-close').onclick=hideStarDetail;
  d.querySelector('.sd-read').onclick=()=>{hideStarDetail();openReader(n.i);};
  d.querySelector('.sd-map').onclick=()=>{
    hideStarDetail();
    gotoMap({year:eraTextToYear(k.era||k.title),site:k.site||null,title:k.title,era:k.era,
      place:k.site||'按时期定位',sources:k.sources,sourceType:k.sourceType,kIdx:n.i});
    document.getElementById('map')?.scrollIntoView({behavior:'smooth',block:'center'});};
  d.onclick=ev=>{const qn=ev.target.closest('.kquote');if(qn)showQuotePop(qn);};
  STAR.detail=ix;
}
function renderStar(box){
  $('kcount').textContent=`${filteredList().length} / ${KN.length} 专题 · 档案墙`;
  box.className='cards view-star';
  box.innerHTML=`<div class="star-wrap"><canvas id="starCanvas"></canvas>
    <div class="star-hud"><span class="star-t">📌 线索档案墙 · ${filteredList().length} 条线索 / ${STAR.cats.length||12} 个档案区</span>
      <span class="star-tip">拖拽画布 · 滚轮缩放 · 点便签就地展开详情</span>
      <button id="starFit">⤢ 全览</button></div>
    <div id="starTip" class="star-tipbox"></div></div>`;
  requestAnimationFrame(()=>{
    const cv=$('starCanvas');STAR.W=cv.clientWidth;STAR.H=cv.clientHeight;
    STAR.zoom=1;STAR.hover=-1;starBuild();
    /* V16.54：默认 zoom=1 保证便签文字可读（126×62px），从左侧第一个档案区开始；
       想看全局再点"全览"按钮缩到 0.42 */
    STAR.pan.x=30-STAR.zones[0].x*1;
    STAR.pan.y=30-STAR.zones[0].y*1;
    starDraw();starLoop();
  });
  function starFit(){
    if(!STAR.worldW||!STAR.worldH)return;
    const z=Math.min(1.15,Math.min((STAR.W-40)/STAR.worldW,(STAR.H-40)/STAR.worldH));
    STAR.zoom=Math.max(.3,Math.min(1.15,z));
    STAR.pan.x=(STAR.W-STAR.worldW*STAR.zoom)/2;
    STAR.pan.y=(STAR.H-STAR.worldH*STAR.zoom)/2;
    hideStarDetail();starDraw();
  }
  const cv=$('starCanvas');let panning=false,lx=0,ly=0,moved=0;
  const screen2node=(ex,ey)=>{const r=cv.getBoundingClientRect();
    return {x:(ex-r.left-STAR.pan.x)/STAR.zoom,y:(ey-r.top-STAR.pan.y)/STAR.zoom};};
  cv.addEventListener('pointerdown',e=>{
    hideStarDetail();
    const p=screen2node(e.clientX,e.clientY);
    const hit=starHit(p.x,p.y);
    if(hit>=0){STAR.drag=STAR.nodes[hit];}else{panning=true;lx=e.clientX;ly=e.clientY;}
    moved=0;cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{
    if(STAR.drag){const p=screen2node(e.clientX,e.clientY);STAR.drag.x=p.x;STAR.drag.y=p.y;moved++;starDraw();return;}
    if(panning){STAR.pan.x+=e.clientX-lx;STAR.pan.y+=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved++;starDraw();return;}
    const p=screen2node(e.clientX,e.clientY);
    const hit=starHit(p.x,p.y);
    if(hit!==STAR.hover){STAR.hover=hit;starDraw();}
    const tip=$('starTip');
    if(hit>=0&&tip){const n=STAR.nodes[hit],r=cv.getBoundingClientRect();
      tip.style.display='block';tip.style.left=Math.min(e.clientX-r.left+14,r.width-240)+'px';tip.style.top=Math.min(e.clientY-r.top+10,r.height-70)+'px';
      tip.innerHTML=`<b>${esc(n.k.title)}</b><span>${esc(n.cat)} · ${esc(n.k.era||'年代待考')} · 点击查看</span>`;}
    else if(tip)tip.style.display='none';
  });
  const up=e=>{
    if(STAR.drag&&moved<3){showStarDetail(STAR.nodes.indexOf(STAR.drag));}
    STAR.drag=null;panning=false;};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',()=>{const t=$('starTip');if(t)t.style.display='none';STAR.hover=-1;});
  cv.addEventListener('wheel',e=>{
    e.preventDefault();const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
    const old=STAR.zoom;
    const unit=e.deltaMode===1?16:(e.deltaMode===2?r.height:1);
    const dy=Math.max(-120,Math.min(120,e.deltaY*unit));
    const f=Math.pow(1.0016,-dy);
    const nz=Math.max(.3,Math.min(3.2,old*f));
    STAR.pan.x=mx-(mx-STAR.pan.x)*(nz/old);STAR.pan.y=my-(my-STAR.pan.y)*(nz/old);
    STAR.zoom=nz;hideStarDetail();starDraw();
  },{passive:false});
  $('starFit').onclick=starFit;
}
/* ===== V16.49 放大阅读层：全屏古籍书页式阅读，字号大 ===== */
function openReader(idx){
  const k=KN[idx];if(!k)return;
  let ov=document.getElementById('reader');
  if(!ov){ov=document.createElement('div');ov.id='reader';ov.className='reader';document.body.appendChild(ov);}
  const cs=catStyle(k.cat),bk=kBook(k);
  const wrapQ=wrapQAll;
  ov.style.setProperty('--cat',cs.c);
  ov.innerHTML=`<div class="reader-mask"></div>
    <article class="reader-page">
      <div class="reader-top"><span class="reader-seal" style="--cat:${cs.c}">${cs.z}</span>
        <span class="reader-cat">${esc(k.cat)}${k.era?' · '+esc(k.era):''}</span>
        <button class="reader-close" title="关闭（Esc）">✕</button></div>
      <h2 class="reader-title">${esc(k.title)}</h2>
      <div class="reader-meta">${bk.s?`<span class="kc-book ${bk.c}">${esc(bk.s)}</span>`:''}<span class="reader-points">${(k.points||[]).length} 条要点</span></div>
      <div class="reader-rule"></div>
      <ol class="reader-body">${(k.points||[]).map(s=>`<li>${wrapQ(s)}</li>`).join('')}</ol>
      <div class="reader-rule"></div>
      <div class="reader-src">${srcLine(k)}</div>
      <div class="reader-foot">
        <button class="rb-nav" data-d="-1">◀ 上一条</button>
        <span class="rb-count">${idx+1} / ${KN.length}</span>
        <button class="rb-nav" data-d="1">下一条 ▶</button>
        <button class="rb-map" data-idx="${idx}">在地图上定位 ▸</button>
      </div>
    </article>`;
  ov.classList.add('show');document.body.style.overflow='hidden';
  ov.querySelector('.reader-mask').onclick=closeReader;
  ov.querySelector('.reader-close').onclick=closeReader;
  ov.querySelectorAll('.rb-nav').forEach(b=>b.onclick=()=>{
    const n=idx+(+b.dataset.d);if(n>=0&&n<KN.length)openReader(n);
  });
  const rb=ov.querySelector('.rb-map');
  if(rb)rb.onclick=()=>{const kk=KN[idx];const y=eraTextToYear(kk.era||kk.title);
    closeReader();gotoMap({year:y,site:kk.site||null,title:kk.title,era:kk.era,place:kk.site||'按时期定位',sources:kk.sources,sourceType:kk.sourceType,kIdx:idx});
    document.getElementById('map')?.scrollIntoView({behavior:'smooth',block:'center'});};
  ov.onclick=ev=>{const qn=ev.target.closest('.kquote');if(qn)showQuotePop(qn);};
}
function closeReader(){const ov=document.getElementById('reader');if(ov)ov.classList.remove('show');document.body.style.overflow='';}
/* 教材引文点击 → 相关事件与简介弹窗 */
function showQuotePop(qn){
  let pop=$('quotePop');
  if(!pop){
    pop=document.createElement('div');pop.id='quotePop';document.body.appendChild(pop);
    document.addEventListener('click',ev=>{const p=$('quotePop');
      if(p&&p.style.display==='block'&&!p.contains(ev.target)&&!ev.target.closest('.kquote'))p.style.display='none';});
  }
  const q=qn.dataset.k||'';
  /* V16.43：按匹配关键词长度降序——最精确的词条优先（如"唯以资产为宗"不被"宗"抢走）；
     最多显示 4 条，避免长引文命中一堆短词条。 */
  const hits=QUOTE_EV.filter(x=>q.indexOf(x.k)>=0).sort((a,b)=>b.k.length-a.k.length).slice(0,4);
  pop.innerHTML=`<h5>「${esc(q.slice(0,42))}${q.length>42?'…':''}」· 词条解释</h5>`
    +(hits.length?hits.map(x=>`<div class="qe"><b>${esc(x.t)}</b>${x.y?`<span style="opacity:.7">　${esc(x.y)}</span>`:''}${x.b?`<span class="qbk">${esc(x.b)}</span>`:''}<div class="qd">${esc(x.d)}</div></div>`).join(''):'<div class="qe"><span style="opacity:.7">该词暂无教材解释词条</span></div>')
    +'<div class="hint" style="margin-top:8px;font-style:italic">词条据教材原文整理 · 点击空白或 Esc 关闭</div>';
  /* V16.53 定位：先显示测量真实尺寸，再就近放在词下方（不够则上方），四边夹紧视口 */
  pop.style.display='block';
  pop.style.left='0px';pop.style.top='0px';
  const r=qn.getBoundingClientRect();
  const pw=pop.offsetWidth,ph=pop.offsetHeight,gap=8;
  /* 词若滚出视口（如阅读层内滚动），退回视口中央显示，避免弹到远处 */
  if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth){
    pop.style.left=Math.round((innerWidth-pw)/2)+'px';
    pop.style.top=Math.round((innerHeight-ph)/2)+'px';
    return;
  }
  let left=r.left;
  if(left+pw>innerWidth-8)left=innerWidth-pw-8;
  if(left<8)left=8;
  let top=r.bottom+gap;
  if(top+ph>innerHeight-8){
    const above=r.top-ph-gap;
    top=above>=8?above:Math.max(8,innerHeight-ph-8);
  }
  pop.style.left=Math.round(left)+'px';pop.style.top=Math.round(top)+'px';
}
function toggleSet(set,key,id){set.has(id)?set.delete(id):set.add(id);store(key,JSON.stringify([...set]));renderCards();}
/* 教材引文 → 相关事件映射（点击知识点中的「引文」弹出；事件与简介均据纲要/选必教材） */
const QUOTE_EV=[
 {k:'苏湖熟',t:'经济重心南移完成',y:'两宋',d:'两宋时期南方经济超过北方，苏湖地区成为全国粮仓，"国家根本，仰给东南"，经济重心南移最终完成。'},
 {k:'仁政',t:'孟子倡导"仁政"',y:'战国',d:'孟子继承孔子思想，主张"民为贵，社稷次之，君为轻"，统治者应省刑罚、薄税敛，施行仁政。'},
 {k:'法治',t:'韩非子主张"以法治国"',y:'战国',d:'法家集大成者韩非子主张以法治国、加强君主集权，为秦统一后的制度提供了理论依据。'},
 {k:'罢黜百家',t:'汉武帝尊崇儒术',y:'西汉',d:'汉武帝接受董仲舒建议，罢黜百家、独尊儒术，儒学自此成为封建社会的主流意识形态。'},
 {k:'存天理',t:'程朱理学形成',y:'两宋',d:'二程与朱熹建立程朱理学，提出"存天理，灭人欲"，南宋后成为官方哲学，明中期后日趋僵化。'},
 {k:'扶清灭洋',t:'义和团运动',y:'1898—1900',d:'义和团提出"扶清灭洋"口号，具有朴素的爱国色彩，后被八国联军镇压，《辛丑条约》签订。'},
 {k:'自强',t:'洋务运动',y:'1861—1895',d:'洋务运动以"自强""求富"为口号，兴办军事与民用工业，是中国近代化的开端，但未使中国走上富强道路。'},
 {k:'求富',t:'洋务运动',y:'1861—1895',d:'洋务运动以"自强""求富"为口号，兴办军事与民用工业，是中国近代化的开端，但未使中国走上富强道路。'},
 {k:'中学为体',t:'"中体西用"',y:'19世纪60—90年代',d:'洋务派以"中学为体，西学为用"为指导思想，主张在维护封建制度的前提下引进西方技术。'},
 {k:'法者天下之公器',t:'维新变法思想',y:'1895—1898',d:'梁启超《变法通议》称"法者天下之公器，变者天下之公理"，主张变法图强，推动戊戌维新运动。'},
 {k:'驱除鞑虏',t:'同盟会纲领与三民主义',y:'1905',d:'同盟会以"驱除鞑虏，恢复中华，创立民国，平均地权"为纲领，孙中山阐发为民族、民权、民生三民主义。'},
 {k:'外争主权',t:'五四运动',y:'1919',d:'巴黎和会上中国外交失败，北京学生喊出"外争主权，内除国贼"，五四运动爆发，是新民主主义革命的开端。'},
 {k:'还我青岛',t:'五四运动',y:'1919',d:'因列强将德国在山东的权益转让给日本，五四运动提出"还我青岛"，掀起全国性的反帝爱国浪潮。'},
 {k:'打倒列强',t:'北伐战争',y:'1926—1928',d:'国民革命军高唱"打倒列强，除军阀"进行北伐，基本推翻北洋军阀统治，后因国民党右派叛变革命而受挫。'},
 {k:'停止内战',t:'抗日救亡运动',y:'1935',d:'《八一宣言》号召"停止内战，一致抗日"；一二·九运动掀起全国抗日救亡运动新高潮。'},
 {k:'工农兵',t:'全面抗战路线',y:'1937',d:'全面抗战开始后，中国共产党提出动员全民族一切力量的全面抗战路线，开辟敌后战场。'},
 {k:'鼓足干劲',t:'社会主义建设总路线',y:'1958',d:'中共八大二次会议提出"鼓足干劲、力争上游、多快好省地建设社会主义"的总路线，随后发动"大跃进"运动。'},
 {k:'以阶级斗争为纲',t:'"文化大革命"',y:'1966—1976',d:'"以阶级斗争为纲"的错误方针导致"文化大革命"发生，给党和国家造成严重灾难，是党在探索社会主义建设道路上的严重曲折。'},
 {k:'一个中心',t:'改革开放与基本路线',y:'1987',d:'中共十三大确立"一个中心、两个基本点"的基本路线，改革开放进入新阶段。'},
 {k:'四个现代化',t:'"四个现代化"的提出',y:'1964',d:'三届全国人大一次会议上周恩来提出建设现代农业、工业、国防和科学技术（四个现代化）的宏伟目标。'},
 {k:'打扫干净屋子',t:'新中国外交三大方针',y:'1949',d:'毛泽东提出"另起炉灶""打扫干净屋子再请客""一边倒"三大方针，奠定了新中国独立自主和平外交的基础。'},
 {k:'法律面前人人平等',t:'罗马法',y:'罗马帝国时期',d:'罗马法蕴含人人平等、公正至上的观念，体系完备，对近代欧美各国的立法与司法产生深远影响。'},
 {k:'教育要面向',t:'"三个面向"',y:'1983',d:'邓小平为教育提出"面向现代化，面向世界，面向未来"，成为新时期教育改革与发展的战略方针。'},
 {k:'世界工厂',t:'英国成为"世界工厂"',y:'19世纪中期',d:'第一次工业革命后，英国的生产能力冠绝全球，成为"世界工厂"，确立"日不落"殖民霸权。'},
 {k:'铁幕',t:'丘吉尔"铁幕演说"',y:'1946',d:'丘吉尔在美国发表演说，称"从波罗的海的什切青到亚得里亚海的的里雅斯特，一幅铁幕已经降落"，揭开冷战序幕。'},
 {k:'国之大事',t:'西周分封制',y:'西周',d:'西周实行分封制与宗法制，"国之大事，在祀与戎"——祭祀与军事是国家政治生活的两件大事。'},
 {k:'封建亲戚',t:'分封制与宗法制',y:'西周',d:'西周"封建亲戚，以藩屏周"，分封同姓亲族与功臣为诸侯，形成天子—诸侯—卿大夫—士的等级序列。'},
 {k:'天子',t:'分封制与宗法制',y:'西周',d:'西周"封建亲戚，以藩屏周"，分封同姓亲族与功臣为诸侯，形成天子—诸侯—卿大夫—士的等级序列。'},
 {k:'天下共苦战斗不休',t:'秦废分封、立郡县',y:'秦',d:'秦统一后鉴于"天下共苦战斗不休"源于分封，采纳李斯建议废除分封制，全面推行郡县制，中央集权由此确立。'},
 {k:'废分封',t:'秦郡县制',y:'秦',d:'秦统一后鉴于"天下共苦战斗不休"源于分封，采纳李斯建议废除分封制，全面推行郡县制，中央集权由此确立。'},
 {k:'唐以资产为宗',t:'两税法',y:'780',d:'唐德宗采纳杨炎建议实行两税法，"唯以资产为宗，不以丁身为本"，征税标准由人丁转向财产。'},
 {k:'滋生人丁',t:'盛世滋生人丁，永不加赋',y:'1712',d:'康熙帝宣布以1711年人丁数为定额，"滋生人丁，永不加赋"，随后雍正朝推行摊丁入亩，人头税逐渐废除。'},
 {k:'上品无寒门',t:'九品中正制',y:'魏晋',d:'九品中正制选官权被门阀士族垄断，出现"上品无寒门，下品无势族"的局面，隋唐被科举制取代。'},
 {k:'律为正文',t:'律令法体系',y:'唐',d:'唐代形成律（刑法）、令（制度）、格（行政）、式（细则）兼备的法典体系，《唐律疏议》代表中华法系最高成就。'},
 {k:'民为贵',t:'孟子倡导"仁政"',y:'战国',d:'孟子继承孔子思想，主张"民为贵，社稷次之，君为轻"，统治者应省刑罚、薄税敛，施行仁政。'},
 {k:'天行有常',t:'荀子的天道观',y:'战国',d:'荀子提出"天行有常，不为尧存，不为桀亡"，主张制天命而用之，体现朴素的唯物思想。'},
 {k:'君子和而不同',t:'孔子的处世思想',y:'春秋',d:'孔子主张"君子和而不同"，提倡求同存异的处世之道，是中华文明兼容并包精神的思想源头之一。'},
 {k:'富贵不能淫',t:'孟子的人格理想',y:'战国',d:'孟子以"富贵不能淫，贫贱不能移，威武不能屈"刻画"大丈夫"人格，成为中华民族的精神坐标。'},
 {k:'路曼曼',t:'屈原与《离骚》',y:'战国',d:'屈原创立"楚辞"，代表作《离骚》以"路曼曼其修远兮，吾将上下而求索"表达执着的爱国求索精神。'},
 {k:'节用而爱人',t:'孔子的为政主张',y:'春秋',d:'孔子主张"节用而爱人，使民以时"，反对苛政与滥用民力，体现早期民本思想。'},
 {k:'施仁政于民',t:'孟子论仁政',y:'战国',d:'孟子对齐宣王言"施仁政于民，省刑罚，薄税敛"，主张以德服人，反对霸道。'},
 {k:'三教合归儒',t:'三教合一',y:'隋唐',d:'隋唐时期儒学家提出"三教合归儒"（三教合一），儒学吸收佛道思想，为宋明理学的形成奠定基础。'},
 {k:'耀兵异域',t:'郑和下西洋',y:'1405—1433',d:'郑和七下西洋，"耀兵异域，示中国富强"，是世界航海史上的壮举，但朝贡贸易未给中国带来持续收益。'},
 {k:'天下之大害',t:'黄宗羲的启蒙思想',y:'明清之际',d:'黄宗羲抨击君主专制"为天下之大害者，君而已矣"，提出君臣共治、以天下为主君为客的进步思想。'},
 {k:'天下兴亡',t:'顾炎武的启蒙思想',y:'明清之际',d:'顾炎武倡导经世致用，后人将其"保天下者，匹夫之贱与有责焉"概括为"天下兴亡，匹夫有责"。'},
 {k:'有田同耕',t:'《天朝田亩制度》',y:'1853',d:'太平天国颁布《天朝田亩制度》，按人口平均分配土地，希望建立"有田同耕，有饭同食"的理想社会，因空想性未能实行。'},
 {k:'反饥饿反内战',t:'国统区学生运动',y:'1947',d:'1947年国统区爆发"反饥饿、反内战、反迫害"运动，形成反对国民党统治的第二条战线。'},
 {k:'三个月',t:'日本"三个月灭亡中国"计划的破产',y:'1937',d:'淞沪会战打破日本"三个月灭亡中国"的狂妄计划，台儿庄大捷取得正面战场重大胜利。'},
 {k:'我们的比赛',t:'新中国的政治制度',y:'新中国',d:'"我们的比赛是一个全国人民大团结的会议"——人民代表大会制度是中国的根本政治制度（引文指全国人民代表大会）。'},
 {k:'反官僚主义',t:'社会主义建设的探索',y:'1950—70年代',d:'建国后党开展整风与反官僚主义等运动，反映了对社会主义建设道路的探索与曲折。'},
 {k:'和平和发展',t:'和平与发展的时代主题',y:'改革开放后',d:'邓小平提出和平与发展是当代世界的两大问题，为中国改革开放与对外政策提供了基本判断。'},
 {k:'大国是关键',t:'新世纪中国外交布局',y:'新世纪',d:'新世纪中国外交布局："大国是关键、周边是首要、发展中国家是基础、多边是重要舞台"。'},
 {k:'一条线',t:'"一条线"外交战略',y:'20世纪70年代',d:'20世纪70年代中国提出"一条线、一大片"战略，联合反对苏联霸权主义，中美关系走向正常化。'},
 {k:'依法治国',t:'依法治国方略',y:'1997起',d:'中共十五大提出依法治国、建设社会主义法治国家，写入宪法，标志着治国方式的重大转变。'},
 {k:'五讲四美',t:'社会主义精神文明建设',y:'1981起',d:'"五讲四美三热爱"是改革开放后社会主义精神文明建设的重要内容。'},
 {k:'民族区域自治',t:'民族区域自治制度',y:'新中国',d:'民族区域自治制度是在国家统一领导下各少数民族聚居地方实行区域自治的基本政治制度。'},
 {k:'境内各民族',t:'民族区域自治制度',y:'新中国',d:'民族区域自治制度是在国家统一领导下各少数民族聚居地方实行区域自治的基本政治制度。'},
 {k:'对内蒙的基本方针',t:'民族区域自治的实践',y:'1947',d:'1947年内蒙古自治区成立，是民族区域自治制度的开端，为处理民族关系提供了范例。'},
 {k:'酝酿交换',t:'科举与铨选',y:'唐',d:'唐代选官制度下官吏铨选日趋规范，"酝酿交换用，优予官职"反映了门荫与科举并行的过渡形态。'},
 {k:'所有公务员',t:'考试院与文官考试',y:'民国',d:'南京国民政府设立考试院，规定公务员须经考试铨叙任用，仿行孙中山五权宪法思想。'},
 {k:'不可接触者',t:'古代印度的种姓制度',y:'古代印度',d:'种姓制度将社会分为婆罗门、刹帝利、吠舍、首陀罗四等，"不可接触者"处于社会最底层，等级贵贱世代相袭。'},
 {k:'手持大刀',t:'义和团运动',y:'1898—1900',d:'义和团以"扶清灭洋"相号召，民间歌谣流传甚广，反帝爱国运动最终被中外反动势力联合镇压。'},
 {k:'鼓励出口',t:'重商主义',y:'16—18世纪',d:'重商主义主张"鼓励出口，减少进口"，是早期殖民国家积累金银、推行贸易保护的基本经济政策。'},
 {k:'全世界无产者',t:'马克思主义的诞生',y:'1848',d:'1848年《共产党宣言》发表，结尾号召"全世界无产者，联合起来"，标志着马克思主义的诞生。'},
 {k:'社会主义可能',t:'列宁主义的贡献',y:'1917',d:'列宁提出社会主义可能首先在少数甚至单独一个资本主义国家内获得胜利，指导了俄国十月革命。'},
 {k:'一切权力归苏维埃',t:'俄国十月革命',y:'1917',d:'"一切权力归苏维埃"是十月革命的口号，布尔什维克领导起义建立世界上第一个社会主义国家。'},
 {k:'十月革命',t:'俄国十月革命',y:'1917',d:'"十月革命一声炮响，给我们送来了马克思列宁主义"，十月革命深刻影响了包括中国在内的世界历史进程。'},

/* V16.43 教材词条 */
 {k:'瓜分一事，实为下策',t:'列强瓜分中国的破产',y:'19世纪末',d:'义和团运动展现中国人民不畏强暴的牺牲精神，粉碎了列强瓜分中国的狂妄计划，列强承认“瓜分一事，实为下策”。',b:'纲要上'},
 {k:'两弹一星',t:'“两弹一星”',y:'20世纪60—70年代',d:'指原子弹、导弹和人造地球卫星。1964年第一颗原子弹爆炸成功，1967年第一颗氢弹，1970年“东方红一号”卫星发射成功，奠定中国大国地位。',b:'纲要上'},
 {k:'政权是由枪杆子中取得',t:'八七会议',y:'1927',d:'1927年八七会议上毛泽东提出“政权是由枪杆子中取得”的重要思想，确定土地革命和武装反抗国民党反动派的总方针。',b:'纲要上'},
 {k:'长期共存、互相监督',t:'多党合作八字方针',y:'1956',d:'社会主义改造基本完成后，中共中央提出“长期共存、互相监督”八字方针，进一步确立社会主义条件下多党合作的基本格局。',b:'选必一'},
 {k:'百花齐放、百家争鸣',t:'双百方针',y:'1956',d:'毛泽东提出艺术问题上“百花齐放”、学术问题上“百家争鸣”，成为促进艺术发展、科学进步和社会主义文化繁荣的指导方针。',b:'纲要上'},
 {k:'凡是毛主席',t:'“两个凡是”',y:'1976—1978',d:'“凡是毛主席做出的决策我们都必须拥护；凡是毛主席的指示我们都要始终不渝地遵循”，束缚思想，成为改革开放前思想解放的障碍，后被“实践是检验真理的唯一标准”讨论打破。',b:'纲要上'},
 {k:'因信称义',t:'宗教改革核心主张',y:'16世纪',d:'马丁·路德主张人的灵魂获救靠自己的信仰，不靠烦琐宗教仪式（信仰即可得救），否定教皇权威，推动宗教改革。',b:'纲要下'},
 {k:'编户齐民',t:'汉代户籍制度',y:'汉',d:'汉朝把百姓编入户籍、按人口征税服役，称“编户齐民”，是国家控制人口与赋役的重要制度。',b:'选必一'},
 {k:'人民行使国家政权的机关',t:'《共同纲领》',y:'1949',d:'1949年中国人民政治协商会议通过具临时宪法性质的《共同纲领》，规定“人民行使国家政权的机关为各级人民代表大会和各级人民政府”。',b:'选必一'},
 {k:'双挂钩一固定',t:'布雷顿森林体系',y:'1944',d:'美元与黄金挂钩、各国货币与美元挂钩，实行固定汇率，确立美元中心的世界货币体系。',b:'选必一'},
 {k:'分共',t:'七一五反革命政变',y:'1927',d:'1927年7月15日汪精卫集团在武汉“分共”，第一次国共合作全面破裂，大革命宣告失败。',b:'纲要上'},
 {k:'交子',t:'世界上最早的纸币',y:'北宋',d:'北宋出现的纸币“交子”是世界上最早的纸币，反映商品经济繁荣；元朝将纸币作为主币发行。',b:'纲要上'},
 {k:'逆全球化',t:'“逆全球化”现象',y:'21世纪',d:'一些国家出现“逆全球化”现象，如英国脱欧公投、美国贸易保护与控制移民，是经济全球化进程中的曲折。',b:'纲要下'},
 {k:'九二共识',t:'“九二共识”',y:'1992',d:'1992年大陆海协会与台湾海基会达成“九二共识”，核心是海峡两岸均坚持一个中国原则。',b:'纲要上'},
 {k:'国王即国家',t:'君主专制特征',y:'近代早期',d:'近代早期欧洲君主专制下“国王即国家”，王权至高无上，国家被视为国王的私产。',b:'纲要下'},
 {k:'废井田，开阡陌',t:'商鞅变法',y:'战国',d:'商鞅变法废除井田制、开垦阡陌，从法律上确立封建土地私有制，推动秦国富强。',b:'纲要上'},
 {k:'大棒加胡萝卜',t:'大棒政策',y:'20世纪初',d:'西奥多·罗斯福援引非洲谚语“手持大棒口如蜜，走遍天涯不着急”说明其外交政策，后发展为“大棒加胡萝卜政策”——武力威胁与经济利诱并用，加强对拉美控制。',b:'纲要下'},
 {k:'日本茶道',t:'茶文化的创新',y:'古代—近代',d:'中国茶文化外传后，在日本形成“日本茶道”，在英国形成“下午茶”，体现中华文化的世界影响。',b:'选必三'},
 {k:'和平演变',t:'“和平演变”',y:'冷战时期',d:'苏联放任西方对东欧的“和平演变”攻势，指通过非战争方式促使社会主义国家改变制度，是东欧剧变、苏联解体的外部原因之一。',b:'纲要下'},
 {k:'希腊化时代',t:'“希腊化时代”',y:'公元前4—前1世纪',d:'亚历山大东征客观上促进民族融合与东西方文化交流，推动“希腊化时代”出现，希腊文化传播到西亚、北非。',b:'选必三'},
 {k:'三三制',t:'“三三制”原则',y:'抗战时期',d:'陕甘宁边区以“三三制”为原则实行普遍、自由、直接、平等的选举——共产党员、左派进步分子、中间分子各占三分之一，团结各阶层抗日。',b:'选必一'},
 {k:'王在法下',t:'英国宪政传统',y:'中古',d:'英国《大宪章》等确立“王在法下”的历史传统，王权受到法律约束，为君主立宪制奠定基础。',b:'选必一'},
 {k:'黄册',t:'明代户籍制度',y:'明',d:'明朝职业定籍、编造“黄册”登记户口与赋役，是加强户籍管理、征发赋役的制度。',b:'选必一'},
 {k:'石油繁荣',t:'海湾产油国“石油繁荣”',y:'20世纪70年代',d:'沙特、科威特等海湾产油国借石油涨价出现“石油繁荣”与经济起飞，改变世界经济格局。',b:'纲要下'},
 {k:'恩赐官爵制',t:'中古后期选官',y:'中古后期',d:'中古后期西方出现“恩赐官爵制”，官职由君主或领主恩赐，后发展为近代文官制度。',b:'选必一'},
 {k:'教皇国',t:'“教皇国”的建立',y:'中古',d:'中世纪天主教会建立“教皇国”，教皇兼具宗教与世俗权力，是西欧封建制度的重要力量。',b:'选必三'},
 {k:'阿拉伯数字',t:'阿拉伯数字的传播',y:'古代',d:'印度人创造的数字符号经阿拉伯人传入欧洲，被称为“阿拉伯数字”，是东西方文化交流的成果。',b:'选必三'},
 {k:'大索貌阅',t:'隋朝户籍清查',y:'隋',d:'隋朝实行“大索貌阅”，按相貌年龄清查户口、查办隐匿人口，加强国家对人口与赋役的控制。',b:'选必一'},
 {k:'悬诗',t:'阿拉伯文学',y:'古代',d:'“悬诗”是阿拉伯古代著名诗歌，与故事集《天方夜谭》同为阿拉伯文化代表。',b:'选必三'},
 {k:'民族的区域自治',t:'民族区域自治制度',y:'1949起',d:'1949年《共同纲领》确定实行“民族的区域自治”“境内各民族一律平等，实行团结互助”，后成为我国基本政治制度。',b:'选必一'},
 {k:'酌加擢用，优予官阶',t:'清末学堂选官',y:'清末',d:'清末新政规定学堂考试合格毕业者给予贡生、举人、进士等出身，优秀者殿试后“酌加擢用，优予官阶”，体现选官制度向近代转型。',b:'选必一'},
 {k:'希腊化世界',t:'“希腊化世界”',y:'公元前4—前1世纪',d:'亚历山大去世后，其征服地区形成“希腊化世界”，希腊文化与东方文化交融。',b:'选必三'},
 {k:'唯以资产为宗',t:'两税法',y:'780',d:'唐德宗采纳杨炎建议实行两税法，“唯以资产为宗，不以丁身为本”，征税标准由人丁转向财产，是赋税制度重大变革。',b:'选必一'},
 {k:'古典时代',t:'古希腊“古典时代”',y:'公元前5—前4世纪',d:'公元前5世纪至前4世纪上半叶是古希腊“古典时代”，巴尔干半岛南部文化高度发展，哲学、戏剧繁荣。',b:'选必三'},
 {k:'社会主义核心价值体系',t:'社会主义核心价值体系',y:'2007',d:'2007年中共十七大提出“社会主义核心价值体系是社会主义意识形态的本质体现”。',b:'纲要上'},
 {k:'十二月党人',t:'“十二月党人”起义',y:'1825',d:'俄国反对封建统治的贵族革命者发动“十二月党人”起义，虽失败但唤醒了俄国民主意识。',b:'纲要下'},
 {k:'三国干涉还辽',t:'“三国干涉还辽”',y:'1895',d:'《马关条约》后俄、德、法三国迫使日本归还辽东半岛，是列强瓜分中国狂潮的开端。',b:'纲要上'},
 {k:'全国人民大团结的会议',t:'中国人民政治协商会议',y:'1949',d:'1949年政协会议开幕，毛泽东致词“我们的会议是一个全国人民大团结的会议”，会议通过《共同纲领》、代行全国人大职权。',b:'选必一'},
 {k:'色目人',t:'元朝“色目人”',y:'元',d:'元朝将臣民分为蒙古人、色目人、汉人、南人四等，色目人指西域各族；元亡后大批色目人留居内地，逐渐与汉族融合。',b:'选必一'},
 {k:'保大清不保中华',t:'“东南互保”',y:'1900',d:'八国联军侵华时东南各省与列强达成“东南互保”，时人有“保中华不保大清”之说，与清廷“保大清不保中华”对比，维护了南方经济与稳定。',b:'纲要上'},
 {k:'保中华不保大清',t:'“东南互保”的评价',y:'1900',d:'肯定说认为“东南互保”是南方各省为保护中国最大利益作出的明智选择，体现“保中华不保大清”态度，维护了南方经济发展成果。',b:'纲要上'},
 {k:'为户籍相伍',t:'秦国户籍编制',y:'前375',d:'公元前375年秦献公“为户籍相伍”，以五家为“伍”编排户口，加强对人口的控制。',b:'选必一'},
 {k:'训政',t:'慈禧“训政”',y:'1898',d:'1898年9月21日慈禧太后再次临朝“训政”，发动戊戌政变，变法失败。另1928年后国民党也有“训政”时期。',b:'选必一'},
 {k:'万里茶道',t:'“万里茶道”',y:'明清',d:'中俄之间以茶叶贸易为主的商道称“万里茶道”，俄国上流社会以中国茶具为珍贵摆设，是中外交流的重要通道。',b:'选必三'},
 {k:'下午茶',t:'茶文化的创新',y:'近代',d:'中国茶文化传入英国后形成“下午茶”风尚，与日本茶道同为中华文化影响世界的体现。',b:'选必三'},
 {k:'宪政',t:'“宪政”时期',y:'1948',d:'1948年蒋介石依《中华民国宪法》就任行宪后首任总统，国民政府改组为总统府、进入“宪政”时期，实为国民党一党专政。',b:'选必一'},
 {k:'建立工人阶级领导',t:'人民民主专政',y:'1949',d:'中共七届二中全会提出“建立工人阶级领导的以工农联盟为基础的人民民主专政的国家”，为新中国政权建设指明方向。',b:'纲要上'},
 {k:'因人设法',t:'《临时约法》的局限',y:'1912',d:'《中华民国临时约法》为限制袁世凯而“因人设法”，违背立法公正性、职权不明，未能真正约束袁世凯，导致政局动荡。',b:'选必一'},
 {k:'非洲年',t:'“非洲年”',y:'1960',d:'1960年有17个非洲国家独立，这一年被称为“非洲年”，是非洲民族解放运动的高潮。',b:'纲要下'},
 {k:'世界难民日',t:'“世界难民日”',y:'2001起',d:'2000年联合国大会决定从2001年起每年6月20日为“世界难民日”，关注全球难民问题。',b:'选必二'},
 {k:'滞胀',t:'“滞胀”现象',y:'20世纪70年代',d:'20世纪70年代资本主义国家出现“滞胀”——经济增长停滞与通货膨胀严重并存，凯恩斯主义失灵，促使新自由主义兴起。',b:'纲要下'},
 {k:'大国一致',t:'“大国一致”原则',y:'1945起',d:'联合国安理会五个常任理事国实行“大国一致”原则（一票否决），是集体安全机制的核心。',b:'选必一'},
 {k:'混血社会',t:'拉丁美洲“混血社会”',y:'近代',d:'拉美种族融合普遍，形成等级分明的“混血社会”，是殖民时代族群结构的产物。',b:'选必三'},
 {k:'中间阶层',t:'“中间阶层”',y:'工业革命后',d:'工业革命后社会阶级结构变化：工业资产阶级与工业无产阶级对立，此外“中间阶层”力量发展。',b:'选必二'},
 {k:'全体一致',t:'国联“全体一致”原则',y:'一战后',d:'国际联盟形成决议采“全体一致”原则，使其无法对侵略行为采取有效行动，成为英法操纵工具。',b:'选必一'},
 {k:'非暴力不合作',t:'“非暴力不合作”运动',y:'20世纪',d:'印度人民在甘地和国大党领导下多次发起“非暴力不合作”运动，以和平方式反抗英国殖民统治。',b:'纲要下'},
 {k:'天可汗',t:'“天可汗”',y:'唐',d:'贞观初年唐军击败东突厥，草原各族尊称唐太宗为“天可汗”，体现唐代民族关系融洽与边疆经略成就。',b:'纲要上'},
 {k:'打倒蒋介石，解放全中国',t:'解放战争口号',y:'1947',d:'1947年中共提出“打倒蒋介石，解放全中国”口号，人民解放军转入战略进攻。',b:'纲要上'},
 {k:'法律应该以社会为基础',t:'马克思主义法学观',y:'近代',d:'“社会不是以法律为基础的……法律应该以社会为基础”，强调法律由社会物质生活条件决定，是马克思主义法学的基本观点。',b:'选必一'},

/* V16.44 教材词条批2 */
 {k:'禅让',t:'禅让制',y:'原始社会末期',d:'原始社会末期以贤能为标准推举部落联盟首领的制度，如尧舜禹禅让。进入阶级社会后被世袭制取代，但成为儒家推崇的理想政治范式。',b:'概念4·禅让正统与认同'},
 {k:'大一统',t:'大一统思想',y:'秦汉起',d:'指国家在政治、疆域、文化上的高度统一。秦汉形成大一统局面，隋重建统一并巩固一体化思想，此后政治分裂被视为自然秩序的暂时失调，统一成为中华文明的核心价值。',b:'概念5·大一统'},
 {k:'分巡',t:'唐代分巡制度',y:'唐',d:'唐中宗后御史台分左右御史，右御史监察州县地方称分巡；分全国为十道派监察使（后改巡察、按察、观察使），加强对地方监察。',b:'地方行政制度的演变'},
 {k:'分察',t:'唐代分察制度',y:'唐',d:'唐代左御史监察朝廷中央政府称分察，与监察地方的分巡相对，共同构成御史台监察体系。',b:'地方行政制度的演变'},
 {k:'子姓',t:'商代子姓',y:'商',d:'商王的同姓宗族。商王带子姓分族巡行四方，所到之处部族纳贡、获赏赐并派人加入王室队伍，体现商代以血缘为纽带的内外服关系。',b:'地方行政制度的演变'},
 {k:'主权在民',t:'主权在民',y:'近代',d:'《临时约法》体现的核心原则，指国家主权属于全体国民。与自由平等、三权分立、责任内阁并列，是辛亥革命后民主共和理念的法律表达。',b:'国家制度与社会治理提纲'},
 {k:'取士不问家世',t:'宋代科举',y:'两宋',d:'两宋科举进一步发展完善，录取不再问家世门第，科举成为选拔官员的主要途径，促进社会阶层流动与文官政治形成。',b:'国家制度与社会治理提纲'},
 {k:'官督商办',t:'官督商办',y:'洋务运动时期',d:'洋务派创办民用企业的一种形式：由官府出面倡导、监管，商人出资经营。既能吸收私人资本，又带官办色彩，但压制了民办实业自主性。',b:'概念13·近代晚清三大新政'},
 {k:'市易法',t:'市易法',y:'北宋王安石变法',d:'王安石变法财政措施之一，设市易务平抑物价、收购滞销货物、向商人放贷，意在限制大商人垄断、增加政府收入。',b:'国家制度与社会治理提纲'},
 {k:'保甲法',t:'保甲法',y:'北宋王安石变法',d:'王安石变法军事措施之一，把居民编入保甲、训练民兵，既加强基层治安，又节省军费，是对传统户籍与兵役制度的改革。',b:'国家制度与社会治理提纲'},
 {k:'猛安谋克',t:'猛安谋克',y:'金',d:'金朝女真族兵农合一组织，猛安为千夫长、谋克为百夫长，既是军事编制也是地方行政单位，承担耕作与作战双重职能。',b:'概念12·古代民族关系和对外交往'},
 {k:'三省六部',t:'三省六部制',y:'隋唐',d:'中央官制：中书省草拟诏令、门下省审核、尚书省执行，尚书省下设吏户礼兵刑工六部。分工明确又相互牵制，标志君主专制中央集权完善。',b:'概念11·古代信息保存和传递'},
 {k:'租庸调制',t:'租庸调制',y:'唐前期',d:'唐代前期赋役制度：租（纳粮）、庸（代役纳绢）、调（纳绢布），以均田制为基础。安史之乱后均田制瓦解，被两税法取代。',b:'国家制度与社会治理提纲'},
 {k:'一条鞭法',t:'一条鞭法',y:'明',d:'张居正改革核心税制：把田赋、徭役、杂税合并为一条，折成银两按田亩征收，征纳由官而非力役，反映赋役货币化与白银广泛使用。',b:'国家制度与社会治理提纲'},
 {k:'摊丁入亩',t:'摊丁入亩',y:'清',d:'清代把丁税并入田赋、按土地多少征税的政策，废除延续两千年的人头税，人身依附关系松弛，利于人口增长与国家财政稳定。',b:'国家制度与社会治理提纲'},
 {k:'诸色户计',t:'诸色户计',y:'元',d:'元朝按职业把居民分为军户、民户、匠户等若干种类，各承担不同义务、世代相袭不得脱籍，正规赋役可部分优免，反映元代户籍管理的等级性。',b:'概念10·古代赋役制度的演变'},
 {k:'草市',t:'草市',y:'魏晋—宋',d:'古代城郊或乡村的民间集市，不受官府市坊严格管辖。宋代商业政策宽松，城郊草市繁荣，与街市、瓦子共同体现城市经济职能增强。',b:'经济与社会生活知识清单'},
 {k:'常平仓',t:'常平仓',y:'汉起',d:'中国最早的专门备荒仓储，西汉耿寿昌创设：谷贱时加价收购以利农，谷贵时降价出售以利民，平抑粮价、备荒赈济。',b:'概念9·古代户籍制度和基层治理'},
 {k:'折纳',t:'折纳·折变',y:'宋',d:'两税法下官府临时改变纳税名目、令税户折纳他物，借物价变动多取，税户负担成倍增加，称折变，是两税法的附加剥削。',b:'概念10·古代赋役制度的演变'},
 {k:'中体西用',t:'中体西用',y:'洋务运动时期',d:'中学为体、西学为用，洋务运动指导思想：以中国传统纲常伦理为根本，采纳西方科技以自强求富，主张中西文化相容互补。',b:'概念13·近代晚清三大新政'},
 {k:'师夷长技以制夷',t:'师夷长技以制夷',y:'鸦片战争后',d:'魏源在《海国图志》中提出的思想：学习西方先进技术以抵御西方侵略，体现近代中国人开眼看世界、寻求自强的觉醒。',b:'概念14·近代救亡图存思想'},
 {k:'天演论',t:'《天演论》',y:'戊戌时期',d:'严复翻译赫胥黎著作，宣传物竞天择、适者生存的进化论思想，警示民族危亡、呼吁变法图强，深刻影响近代中国知识分子。',b:'概念13·近代晚清三大新政'},
 {k:'新学伪经考',t:'《新学伪经考》',y:'戊戌时期',d:'康有为著作，宣称东汉以来古文经为刘歆伪造，借经学考据否定传统、论证变法合理性，是维新派托古改制的理论基础。',b:'概念13·近代晚清三大新政'},
 {k:'实业救国',t:'实业救国',y:'19世纪末—20世纪初',d:'甲午战后兴起的思潮，主张通过发展近代工商业挽救民族危亡。张謇等创办实业，推动民族资本主义初步发展。',b:'经济与社会生活知识清单'},
 {k:'劳动神圣',t:'劳动神圣',y:'五四运动后',d:'五四后马克思主义传播，先进知识分子深入劳工调查、宣传劳动神圣，旨在启发工人阶级觉悟、促其认识自身地位与使命。',b:'概念14·近代救亡图存思想'},
 {k:'日心说',t:'日心说',y:'16世纪',d:'哥白尼提出的天文学理论，以太阳为中心，打破长期居于宗教统治地位的地心说，实现天文学根本变革，是近代科学革命的重要标志。',b:'概念18·近代西方思想解放'},
 {k:'信息难题',t:'君主的信息难题',y:'唐',d:'君主政务信息过多反而难以处理决策的困境。武则天设匦让官民上书，因数量太多难以及时处理，反映专制体制下信息传递与处理的矛盾。',b:'概念11·古代信息保存和传递'},
 {k:'六经',t:'六经',y:'先秦',d:'《诗》《书》《礼》《乐》《易》《春秋》六部儒家经典。梁启超称其中含民权思想、叶德辉反驳，争议实质是维新派借经学论证政治变革。',b:'概念13·近代晚清三大新政'},
 {k:'氏族志',t:'《氏族志》',y:'唐',d:'唐太宗下令修撰的全国总谱，收集293个家族排定等级，意在打击门阀士族、抬高皇族与庶族，是唐代重整社会等级秩序的举措。',b:'概念6·士的流变'},
 {k:'开皇律',t:'《开皇律》',y:'隋',d:'隋文帝制定的法典，确立封建五刑等制度，对唐律及后世中华法系影响深远，是隋重建统一后制度建设的重要成果。',b:'概念5·大一统'},
 {k:'唐律疏议',t:'《唐律疏议》',y:'唐',d:'唐代法典及其官方注释，是中华法系代表作，标志中国古代法律制度成熟，对东亚各国立法产生深远影响。',b:'国家制度与社会治理提纲'},
 {k:'大明律',t:'《大明律》',y:'明',d:'明朝以唐律为蓝本制定的法典，司法实践中重视例，采取律为正文、例为附注的形式，是明代法律体系核心。',b:'国家制度与社会治理提纲'},
 {k:'罗马民法大全',t:'《罗马民法大全》',y:'6世纪',d:'东罗马帝国查士丁尼时期编纂的罗马法汇编，系统保存罗马法成果，蕴含人人平等、公正至上观念，对近代欧美立法司法影响深远。',b:'国家制度与社会治理提纲'},
 {k:'拿破仑法典',t:'《拿破仑法典》',y:'19世纪初',d:'拿破仑时期颁布的法典，确立自由平等、私有财产神圣不可侵犯等原则，成为近代大陆法系典范。',b:'国家制度与社会治理提纲'},
 {k:'世界遗产名录',t:'《世界遗产名录》',y:'1972起',d:'《世界遗产公约》规定将全人类共同遗产列入名录重点保护，推动各国保护文化遗产与自然遗产，体现文化传承的国际协作。',b:'文化交流与传播知识清单'},
 {k:'海上丝绸之路',t:'海上丝绸之路',y:'汉—宋元',d:'中国与海外诸国海上贸易与文化交流的通道，宋元时期因造船与航海技术进步、经济重心南移而繁荣，瓷器丝绸远销海外。',b:'经济与社会生活知识清单'},
 {k:'工农武装割据',t:'工农武装割据思想',y:'土地革命时期',d:'毛泽东提出的革命道路理论：在中国共产党领导下，以武装斗争、土地革命、根据地建设三者结合，走农村包围城市、武装夺取政权的道路。',b:'概念17·近代红色精神赓续'},
 {k:'一五计划',t:'第一个五年计划',y:'1953—1957',d:'新中国工业化起步计划，集中力量发展重工业，奠定社会主义工业化初步基础，与三大改造共同构成向社会主义过渡的重要内容。',b:'经济与社会生活知识清单'},
 {k:'百日维新',t:'百日维新',y:'1898',d:'光绪帝颁布变法诏令、维新派推行的改革，历时103天因慈禧太后发动政变而失败，又称戊戌变法，是近代中国重要制度变革尝试。',b:'概念13·近代晚清三大新政'},
 {k:'资政新篇',t:'《资政新篇》',y:'太平天国后期',d:'洪仁玕提出的改革方案，主张学习西方、发展资本主义工商业，是先进中国人最早提出的在中国发展资本主义的方案，但缺乏实施的社会条件。',b:'概念14·近代救亡图存思想'},
 {k:'天朝田亩制度',t:'《天朝田亩制度》',y:'太平天国前期',d:'太平天国纲领性文件，主张按人口平均分配土地，建立有田同耕、有饭同食的理想社会，反映农民对土地的迫切要求，但带有空想色彩。',b:'概念14·近代救亡图存思想'},
 {k:'少年中国说',t:'《少年中国说》',y:'1900',d:'梁启超名篇，以少年智则国智、少年强则国强呼唤少年担当救国责任，表达维新派对中国未来的期望，激励一代青年。',b:'概念14·近代救亡图存思想'},
 {k:'求同存异',t:'求同存异方针',y:'1955',d:'周恩来在万隆亚非会议上提出的方针，主张亚非国家撇开意识形态分歧、寻求共同利益，推动会议成功，加强了中国与亚非国家联系。',b:'国家制度与社会治理提纲'},
 {k:'中华民族',t:'中华民族',y:'近代以来',d:'近代民族危机中形成并强化的民族共同体概念。梁启超等提出中华民族概念，强调中国各民族一体性，成为凝聚民族认同的核心观念。',b:'概念14·近代救亡图存思想'},
 {k:'海禁',t:'海禁政策',y:'明清',d:'明清限制民间海外贸易与交往的政策，禁止私自出海、限定通商口岸，阻碍海外市场开拓与中外交流，是闭关自守倾向的表现。',b:'文化交流与传播知识清单'},
 {k:'一带一路',t:'一带一路倡议',y:'2013起',d:'丝绸之路经济带和21世纪海上丝绸之路的合称，旨在促进沿线国家互联互通与经济合作，是新时代中国扩大对外开放的重要倡议。',b:'国家制度与社会治理提纲'},
];
/* 世界史数据与锚点弹卡（统一舆图）—— V15.1 恢复：此前清理旧模块时误删 */
const WLD=JS.world||{eras:[],anchors:[],routes:[],land:[]};
/* V10.5 相位模型：208 个 phase 的几何在 JS.phases（s=快照名），渲染统一经 phaseFor 取形 */
if(JS.bootPhase&&!(JS.phases||[]).length)JS.phases=[JS.bootPhase];  /* V16.38：首朝疆域立即可用，不被"加载中"阻塞 */
let PH=Object.fromEntries((JS.phases||[]).map(p=>[p.s,p]));  /* Web版：完整数据到位后由 applyPhases 重算 */
let AXIS_Y0=(JS.bootPhase?JS.bootPhase.f:-500);  /* Web版占位 */
/* V16.4：时间轴上限取朝代与相位最大值（prc 到 2026），使现代年份可检索/拖动 */
let AXIS_Y1=2026;  /* Web版占位 */
const ERA_NAME={};JS.eras.forEach(e=>ERA_NAME[e.key]=e.name);   /* 城池沿革用：朝代 key → 名称 */
function phaseFor(era,snap){
  const ph=PH[snap||era.snap];
  if(ph)return ph;
  return {s:era.snap,f:era.snapFrom||era.from,t:era.snapTo||era.to,regions:[],polities:[]};
}
function firstCnEraFor(wi){const w=WLD.eras[wi];if(!w)return -1;return JS.eras.findIndex(e=>e.from<=w.t&&e.to>=w.f);}
/* V11 世界政区 40 相位联动：按当前时间轴年份取最近权威年份的世界政区相。
   currentAxisYear：拖动游标时用 scrubYear；否则取当前朝代极盛相年份中点。 */
function currentAxisYear(){
  if(state.scrubYear!=null)return state.scrubYear;
  const e=JS.eras[state.era];if(!e)return -500;
  const ph=phaseFor(e,state.snap);
  return Math.round(((ph.f||e.from)+(ph.t||e.to))/2);
}
let WPOL_YR=null,WPOL_KEY=null;
function worldPolitiesForYear(y,era){
  const wp=JS.wpol;if(!wp||!wp.years)return [];
  let best=wp.years[0][1],byr=wp.years[0][0],bd=1e18;
  for(const [yr,k] of wp.years){const d=Math.abs(yr-y);if(d<bd){bd=d;best=k;byr=yr;}}
  WPOL_YR=byr;WPOL_KEY=best;
  return wp[best]||[];
}
/* ===== V12 世界政区连续形变（同名政权逐点插值，替代 V11 的最近相跳变）=====
   40 权威年份作关键帧：当前年份落在 y0<y<y1 之间时，同名政权环按中心匹配、
   重采样后逐点线性插值；仅一帧存在的政权淡入淡出。环点顺序统一从度数最小顶点起、
   按与原环一致的绕向，避免插值时扭结撕裂。结果缓存按年份键，拖动时 O(1) 命中。 */
const WPM_CACHE=new Map();
/* 环 → 沿周长等距重采样到 N 点（闭合）。统一绕向：面积符号为正（逆时针）时翻转使其与另一环同向由调用方处理 */
function wpmResample(ring,N){
  if(!ring||ring.length<3)return null;
  let pts=ring.slice();
  if(pts.length>1&&pts[0][0]===pts[pts.length-1][0]&&pts[0][1]===pts[pts.length-1][1])pts=pts.slice(0,-1);
  const n=pts.length;if(n<3)return null;
  // 累计弧长
  const cum=[0];let total=0;
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];total+=Math.hypot(b[0]-a[0],b[1]-a[1]);cum.push(total);}
  if(total<1e-9)return null;
  const out=new Array(N);let seg=0;
  for(let k=0;k<N;k++){
    const t=total*k/N;
    while(seg<n-1&&cum[seg+1]<t)seg++;
    const segLen=cum[seg+1]-cum[seg]||1e-9;
    const f=(t-cum[seg])/segLen;
    const a=pts[seg],b=pts[(seg+1)%n];
    out[k]=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  }
  return out;
}
function wpmRingArea(r){let s=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];s+=a[0]*b[1]-b[0]*a[1];}return s/2;}
function wpmRingCenter(r){let x=0,y=0;for(const c of r){x+=c[0];y+=c[1];}return [x/r.length,y/r.length];}
/* 两环对齐（V14.2 关键修复：消除权威年份切换跳变/漂移）。
   ⚠️ 旧版把 A、B 都重采样到 48 点并旋转 B 起点 → t=1 时结果 ≠ B 原始环，
   下一帧直接取 B 原始几何时发生跳变（拜占庭边界瞬移 7°），表现为"疆域漂移"。
   新版：以 B 原始环为目标（点数/点序/起点都不动，保证 t=1 精确等于 B），
   仅把 A 重采样到 B 的点数、统一绕向、旋转 A 起点对齐 B，再逐点插值。 */
function wpmInterpRing(ra,rb,t,N){
  // B 用原始环（去闭合尾点），绝不重采样/旋转
  let B=rb.slice();
  if(B.length>1&&B[0][0]===B[B.length-1][0]&&B[0][1]===B[B.length-1][1])B=B.slice(0,-1);
  if(B.length<3)return null;
  const n=B.length;
  // A 重采样到 n 点
  let A=wpmResample(ra,n);
  if(!A)return null;
  // 绕向与 B 一致
  if(Math.sign(wpmRingArea(A))!==Math.sign(wpmRingArea(B)))A=A.slice().reverse();
  // 旋转 A 起点对齐 B（试探所有相位取总距离最小）
  let bestShift=0,bestD=1e18;
  for(let s=0;s<n;s++){
    let d=0;for(let i=0;i<n;i++){const ai=(i+s)%n;d+=(A[ai][0]-B[i][0])**2+(A[ai][1]-B[i][1])**2;}
    if(d<bestD){bestD=d;bestShift=s;}
  }
  // t=1 精确返回 B 原始点序（闭合尾点由下游 smoothPath 处理）
  if(t>=1)return B;
  const out=new Array(n);
  for(let i=0;i<n;i++){const ai=(i+bestShift)%n;out[i]=[A[ai][0]+(B[i][0]-A[ai][0])*t,A[ai][1]+(B[i][1]-A[ai][1])*t];}
  return out;
}
/* 两个政权对象的环集合插值。按中心距离贪心匹配 A/B 的 paths；未匹配的环：
   属于 A→按 A 环淡出，属于 B→按 B 环淡入（用 p.alpha 标记）。 */
function wpmInterpPolity(pa,pb,t){
  const N=48;
  const A=(pa.paths||[]).map(r=>({r,c:wpmRingCenter(r)}));
  const B=(pb.paths||[]).map(r=>({r,c:wpmRingCenter(r)}));
  const usedB=new Set();const rings=[];
  A.forEach(a=>{
    let bi=-1,bd=1e18;
    B.forEach((b,j)=>{if(usedB.has(j))return;const d=Math.hypot(a.c[0]-b.c[0],a.c[1]-b.c[1]);if(d<bd){bd=d;bi=j;}});
    // 中心距离阈值 30°：过远视为不同政权扩张/收缩，改为淡入淡出而非硬连
    if(bi>=0&&bd<30){usedB.add(bi);const ir=wpmInterpRing(a.r,B[bi].r,t,N);if(ir)rings.push({r:ir,a:1});}
    else rings.push({r:a.r,a:1-t});
  });
  B.forEach((b,j)=>{if(!usedB.has(j))rings.push({r:b.r,a:t});});
  const cn=/[一-龥]/.test(pb.cn)?pb.cn:pa.cn;
  const tint=(t<0.5?pa.tint:pb.tint)||'#a99a72';
  return {cn,tint,a:pa.a*(1-t)+pb.a*t,rings,alpha:1};
}
/* V14.3：世界政区"稳定模式"开关。
   用户反馈连续形变拖动时涂色持续移动 = 疆域漂移感突出。默认稳定：世界政区取最近权威年份相，
   仅跨权威年份切换（中国疆域仍 208 相位连续形变，主线体验不变）。
   若想恢复逐点形变，把 WORLD_MORPH 设 true（保留 V12 全部形变代码）。 */
let WORLD_MORPH=false;
function wpolStable(y){
  const list=worldPolitiesForYear(y);
  const wrapped=(list||[]).map(p=>({cn:p.cn,tint:p.tint,a:p.a,alpha:1,
    rings:(p.paths||[]).map(r=>({r,a:1}))}));
  return {list:wrapped,t:1,span:'stable@'+WPOL_YR};
}
function worldPolitiesMorph(y){
  if(!WORLD_MORPH)return wpolStable(y);
  const wp=JS.wpol;if(!wp||!wp.years){return {list:worldPolitiesForYear(y),t:1,span:'single'};}
  const ck='m'+Math.round(y*10);
  if(WPM_CACHE.has(ck))return WPM_CACHE.get(ck);
  const years=wp.years; // [[yr,key],...] 升序
  // 定位 y 落在 years[i][0] .. years[i+1][0] 之间
  let i=0;while(i<years.length-1&&years[i+1][0]<=y)i++;
  const y0=years[i][0],k0=years[i][1];
  if(i>=years.length-1){ // 末端之后：取最后一相
    WPOL_YR=y0;WPOL_KEY=k0;
    const res={list:wp[k0]||[],t:1,span:'end'};WPM_CACHE.set(ck,res);return res;
  }
  const y1=years[i+1][0],k1=years[i+1][1];
  const t=Math.max(0,Math.min(1,(y-y0)/(y1-y0)));
  const A=wp[k0]||[],B=wp[k1]||[];
  const bmap=new Map();B.forEach(p=>bmap.set(p.cn,p));
  const amap=new Map();A.forEach(p=>amap.set(p.cn,p));
  const list=[];
  A.forEach(pa=>{
    const pb=bmap.get(pa.cn);
    if(pb){list.push(wpmInterpPolity(pa,pb,t));}
    else{ // 仅 A 有：淡出
      list.push({cn:pa.cn,tint:pa.tint,a:pa.a,alpha:1-t,
        rings:(pa.paths||[]).map(r=>({r,a:1}))});
    }
  });
  B.forEach(pb=>{if(!amap.has(pb.cn)){
    list.push({cn:pb.cn,tint:pb.tint,a:pb.a,alpha:t,
      rings:(pb.paths||[]).map(r=>({r,a:1}))});
  }});
  WPOL_YR=t<0.5?y0:y1;WPOL_KEY=t<0.5?k0:k1;
  const res={list,t,span:y0+'~'+y1};
  if(WPM_CACHE.size>400)WPM_CACHE.clear();
  WPM_CACHE.set(ck,res);
  return res;
}
/* 矢量陆地（Natural Earth）：V16.19 改江山纸色系（近 #efe8da/--province-fill），填色减淡
   让 canvas 地形浮雕主导（江山 #terrain-relief-layer opacity .62 的观感）；墨晕双描边海岸保留 */
function wlandSvg(){
  let h='';
  WLD.land.forEach(r=>{h+=`<path d="${smoothPath(r)}" fill="url(#wLandG)" fill-opacity=".55"/>`;});
  WLD.land.forEach(r=>{h+=`<path d="${smoothPath(r)}" fill="none" stroke="rgba(122,104,80,.22)" stroke-width="${sw(2.6)}" stroke-linejoin="round"/>`;});
  WLD.land.forEach(r=>{h+=`<path d="${smoothPath(r)}" fill="none" stroke="#8d8272" stroke-width="${sw(.85)}" stroke-linejoin="round"/>`;});
  return h;
}
function showAnchor(i){
  const a=WLD.anchors[i];if(!a)return;
  const era=WLD.eras[a.e]||{n:''};
  const ci=firstCnEraFor(a.e);
  const card=$('siteCard');
  card.innerHTML=`<span class="sclose" title="关闭">✕</span><h4>${esc(a.n)}</h4>
    <div class="where">${esc(era.n)}${a.u?' · '+esc(a.u):''}${ci>=0?' · 约当中国'+esc(JS.eras[ci].name):''}</div>
    <p style="font-size:12.5px;color:var(--ink2);margin:0 0 6px">${esc(a.d)}</p>
    <div class="hint">经纬 ${a.c[0]}°, ${a.c[1]}° · 资料据 Natural Earth / NASA / 江山时序</div>`;
  $('linkCard')?.classList.remove('show');
  card.classList.add('show');
  document.querySelector('#siteCard .sclose').onclick=()=>card.classList.remove('show');
}
function doSearch(q){
  q=q.trim().toLowerCase();const box=$('results');
  if(!q){box.classList.remove('show');box.innerHTML='';return;}
  /* V16.2：借鉴江山时序「年号/公元纪年检索」——输入 616 / 前214 / 公元1083年 直接跳年 */
  const ym=q.match(/^(?:公元|公历)?\s*(前)?\s*(\d{1,4})\s*年?$/);
  if(ym){
    let y=Math.min(AXIS_Y1,Math.max(AXIS_Y0,+ym[2]*(ym[1]?-1:1)));
    setPhaseByYear(y);
    box.innerHTML=`<div class="ritem"><span class="tag">年份</span><span class="txt">已跳到 <b>${y<0?'公元前 '+(-y):'公元 '+y}</b> 年 · ${esc((JS.eras.find(e=>y>=e.from&&y<=e.to)||{}).name||'—')}</span></div>`;
    box.classList.add('show');return;
  }
  const eraIdx={};JS.eras.forEach((e,i)=>eraIdx[e.key]=i);
  const idx=[
   ...JS.eras.map((e,i)=>({type:'朝代',id:'e'+i,title:e.name,text:e.name+' '+(e.regions||[]).map(r=>r.name).join(' ')})),
   ...Object.entries(JS.settlements).map(([k,s])=>({type:'城池',id:k,title:k,text:k+' '+(s.modern||'')+' '+(s.eras||[]).map(e=>e.remark).join(' ')})),
   ...KN.map((k,i)=>({type:'知识点',id:'k'+i,title:k.title,text:k.title+' '+k.points.join('')+' '+kBook(k).s})),
   ...Object.entries(JS.events||{}).flatMap(([k,list])=>list.map((v,i)=>({type:'大事',id:'ev'+eraIdx[k]+'_'+i,title:(v.y<0?'前'+(-v.y):v.y)+'年 '+v.t.slice(0,16),text:v.t}))),
   ...(JS.stages||[]).map((s2,i)=>({type:'阶段',id:'s'+i,title:s2.name+' '+s2.range,text:s2.name+' '+s2.tag+' '+s2.p+' '+s2.e+' '+s2.c+' '+s2.n})),
   ...(JS.journeys||[]).map((j,i)=>({type:'行迹',id:'j'+i,title:j.name,text:j.name+' '+j.era+' '+j.desc+' '+j.pts.map(p=>p[0]).join(' ')+' '+(j.quote||'')})),
   ...(JS.journeys||[]).flatMap((j,ji)=>(j.knowledge||[]).map(k=>({type:'行迹',id:'j'+ji,title:j.name+' · '+k.t,text:k.t+' '+k.d+' '+(k.q||'')}))),
   ...((JS.world||{}).anchors||[]).map((a,i)=>({type:'世界',id:'w'+i,title:a.n,text:a.n+' '+a.d+' '+a.u})),
   ...(WLD.eras||[]).flatMap((e,i)=>(e.events||[]).map((v,k)=>({type:'世界',id:'we'+i+'_'+k,title:v.w+' '+v.t.slice(0,12),text:v.t})))
  ];
  const hits=idx.filter(x=>x.text.toLowerCase().includes(q)).slice(0,30);
  box.innerHTML=hits.length?hits.map(h=>`<div class="ritem" data-t="${h.type}" data-id="${h.id}"><span class="tag">${h.type}</span><span class="txt"><b>${esc(h.title)}</b>　${esc(h.text.replace(/<[^>]+>/g,'').slice(0,70))}…</span></div>`).join(''):'<div class="ritem"><span class="txt">未命中，换个关键词</span></div>';
  box.classList.add('show');
  box.querySelectorAll('.ritem[data-t]').forEach(n=>n.onclick=()=>{
    const t=n.dataset.t,id=n.dataset.id;
    if(t==='朝代')setEra(+id.slice(1));
    else if(t==='城池'){showSite(id);$('detail').scrollIntoView({behavior:'smooth',block:'center'});}
    else if(t==='知识点'){
      /* V16.43：搜索命中可能被当前教材/主题筛选隐藏——先清筛选再定位 */
      const ki=+id.slice(1),kk=KN[ki];
      if(kk){
        if(state.kfilter!=='全部'&&kk.cat!==state.kfilter)state.kfilter='全部';
        if(state.kbook!=='全部')state.kbook='全部';
        renderFilters();renderCards();
      }
      const tEl=document.querySelector(`[data-k="${id}"]`);
      if(tEl){tEl.scrollIntoView({behavior:'smooth',block:'center'});tEl.classList.add('flash');setTimeout(()=>tEl.classList.remove('flash'),1200);}
    }

    else if(t==='大事'){const p=id.slice(2).split('_');setEra(+p[0]);$('map').scrollIntoView({behavior:'smooth',block:'center'});}
    else if(t==='阶段'){const b=$('stageCards');if(b)b.scrollIntoView({behavior:'smooth',block:'start'});}
    else if(t==='行迹'){const j=(JS.journeys||[])[+id.slice(1)];if(j){state.journeyId=j.id;renderJourneys();$('journeyPanel')?.scrollIntoView({behavior:'smooth',block:'center'});}}
    else if(t==='世界'){
      if(id.startsWith('we')){const p=id.slice(2).split('_');const wi=+p[0];const ce=firstCnEraFor(wi);if(ce>=0)setEra(ce);$('map').scrollIntoView({behavior:'smooth',block:'center'});}
      else{const i=+id.slice(1);const a=WLD.anchors[i];if(a){const ce=firstCnEraFor(a.e);if(ce>=0)setEra(ce);showAnchor(i);$('map').scrollIntoView({behavior:'smooth',block:'center'});}}
    }
    box.classList.remove('show');
  });
}
function flash2(n){n.style.transition='box-shadow .3s';n.style.boxShadow='0 0 0 3px var(--cinnabar)';setTimeout(()=>{n.style.boxShadow='';},900);}
function togglePlay(){
  if(state.timer){clearInterval(state.timer);state.timer=null;$('play').textContent='▶ 演绎';return;}
  /* V12 连播：沿 208 相位时间轴逐年推进（不再按 17 朝跳），疆域+世界政区连续形变。
     步长约为全程/90，配合 setPhaseByYear 内 ≥6 年节流重绘，既不卡顿也不跳帧。 */
  let y=state.scrubYear!=null?state.scrubYear:Math.round(((phaseFor(JS.eras[state.era]).f)+(phaseFor(JS.eras[state.era]).t))/2);
  if(y<AXIS_Y0||y>AXIS_Y1)y=AXIS_Y0;
  const step=Math.max(6,Math.round((AXIS_Y1-AXIS_Y0)/90));
  state.timer=setInterval(()=>{
    y+=step;
    if(y>AXIS_Y1)y=AXIS_Y0;   // 到末端循环回起点
    setPhaseByYear(y);
  },Math.max(90,state.speed*1000/2.2));  // speed 档位 2.2s 为基准，1.2→约0.55s/帧
  $('play').textContent='⏸ 暂停';
}
/* —— 江山时序式可拖动时间轴（V10.5）：朝代分段带 + 相位刻度 + 游标，拖动时疆域随相位连续变形 —— */
let _scrub=false;
function buildAxis(){
  const ax=$('timeaxis');if(!ax)return;
  const phs=JS.phases||[];if(!phs.length)return;
  const W=Math.max(320,ax.clientWidth||874),H=46;
  const xOf=y=>(y-AXIS_Y0)/(AXIS_Y1-AXIS_Y0)*W;
  /* V16.27 性能：时间轴骨架（底衬+18段朝代+208刻度，约230节点）只在首次或宽度变化时构建；
     切朝代/拖动游标只更新高亮样式与游标位置（几处属性写入），避免整棵 SVG 反复重建触发重排。 */
  const needBuild=!ax.querySelector('svg')||ax.dataset.axisW!==String(W);
  if(needBuild){
    let h='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">';
    h+='<rect x="0" y="7" width="'+W+'" height="'+(H-14)+'" fill="#f3ecda"/>';
    JS.eras.forEach((e,i)=>{
      const ph=phaseFor(e);
      const a=Math.max(AXIS_Y0,e.modern?e.from:ph.f),b=Math.min(AXIS_Y1,e.modern?e.to:ph.t);
      const x0=xOf(a),x1=xOf(b),segW=Math.max(1,x1-x0);
      const cx=(x0+x1)/2;
      h+='<rect class="ax-seg" data-i="'+i+'" x="'+x0.toFixed(1)+'" y="7" width="'+segW.toFixed(1)+'" height="'+(H-14)+'" fill="#eae0c4" stroke="#c9b896" stroke-width="0.6"/>';
      if(segW>46)h+='<text class="ax-name" data-i="'+i+'" x="'+cx.toFixed(1)+'" y="28" text-anchor="middle" font-size="12" fill="#6b5a44" font-weight="400">'+e.name+'</text>';
      else if(segW>22)h+='<text class="ax-name" data-i="'+i+'" x="'+cx.toFixed(1)+'" y="27" text-anchor="middle" font-size="9.5" fill="#6b5a44">'+e.name+'</text>';
    });
    phs.forEach(p=>{
      const x=xOf(p.f);
      h+='<line x1="'+x.toFixed(1)+'" y1="'+(H-9)+'" x2="'+x.toFixed(1)+'" y2="'+(H-3)+'" stroke="rgba(122,104,80,.45)" stroke-width="1"/>';
    });
    h+='<g id="axHandle"><line id="axHandleLine" x1="0" y1="1" x2="0" y2="'+(H-1)+'" stroke="#9e2a2b" stroke-width="2"/>'
      +'<circle id="axHandleDot" cx="0" cy="'+(H/2)+'" r="6.5" fill="#9e2a2b" stroke="#f4ecd8" stroke-width="1.5"/></g>';
    h+='</svg>';
    ax.innerHTML=h;ax.dataset.axisW=String(W);
  }
  // 只切高亮状态（不重建节点）
  ax.querySelectorAll('.ax-seg').forEach((n,i)=>n.setAttribute('fill',i===state.era?'rgba(158,42,43,.32)':'#eae0c4'));
  ax.querySelectorAll('.ax-name').forEach(n=>{
    const on=+n.dataset.i===state.era;
    n.setAttribute('fill',on?'#9e2a2b':'#6b5a44');
    if(parseFloat(n.getAttribute('font-size'))>10)n.setAttribute('font-weight',on?'800':'400');
  });
  const sy=state.scrubYear==null?phaseFor(JS.eras[state.era]).f:state.scrubYear;
  const xs=xOf(sy).toFixed(1);
  const ln=document.getElementById('axHandleLine'),dot=document.getElementById('axHandleDot');
  if(ln){ln.setAttribute('x1',xs);ln.setAttribute('x2',xs);}
  if(dot)dot.setAttribute('cx',xs);
}
/* V14.9 流畅性：把同一帧内多次 renderMap 合并为一次。
   拖动时间轴时 pointermove 可能触发几十次 setPhaseByYear，原来每次都全量重建 SVG（~58ms/次 → 卡顿）。
   rAF 合并后每帧最多重绘一次，拖动只呈现最终状态，肉眼更顺滑。 */
let _renderRAF=0,_renderKeep=false;
function scheduleRenderMap(keep){
  if(keep)_renderKeep=true;
  if(_renderRAF)return;
  _renderRAF=requestAnimationFrame(()=>{
    _renderRAF=0;const k=_renderKeep;_renderKeep=false;renderMap(k);
  });
}
function flushRenderMap(){   // 拖动结束/关键节点强制立即出帧
  if(_renderRAF){cancelAnimationFrame(_renderRAF);_renderRAF=0;}
  const k=_renderKeep;_renderKeep=false;renderMap(k);
}
function setPhaseByYear(y){
  const phs=JS.phases||[];if(!phs.length)return;
  let ph=phs.find(p=>y>=p.f&&y<=p.t);
  /* V16.4：1949+ 无现代疆域几何。若沿用最近相位（1948 民国）会把 state.era 切到 roc，
     导致世界视图画 1950 政区却标「中华民国」。改为：现代年份切到 prc 朝代，
     snap 仍指向 1948 相位仅作地图底形（下方 renderEraInfo 明确提示疆域未覆盖）。 */
  const modern=y>=1949;
  if(!ph){let bd=1e18;ph=phs[0];for(const p of phs){const d=y<p.f?p.f-y:y-p.t;if(d<bd){bd=d;ph=p;}}}
  state.scrubYear=y;
  const ei=modern?JS.eras.findIndex(e=>e.key==='prc'):JS.eras.findIndex(e=>e.key===ph.k);
  if(ei>=0&&ei!==state.era){state.era=ei;store('ht_era',''+state.era);renderDynasties();}
  const changed=state.snap!==ph.s;
  // V12 世界形变：年份每变化 ≥6 年即重绘（权威年份间隔约 30~100 年，6 年一帧足够丝滑且不卡）
  const wChanged=Math.abs((state._wpolY==null?1e9:y)-state._wpolY)>=6;
  state._wpolY=y;
  state.snap=ph.s;
  const era=JS.eras[state.era];
  $('yearFromText').innerHTML=(ph.f<0?'公元前 <b>':'公元 <b>')+Math.abs(ph.f)+'</b> 年';
  $('yearToText').innerHTML=(ph.t<0?'至 公元前 <b>':'至 公元 <b>')+Math.abs(ph.t)+'</b> 年';
  $('dynastyTitle').textContent=era.name+'（'+(ph.f<0?'前':'')+Math.abs(ph.f)+'年疆域）';
  /* 修复：缩放/平移的防抖重绘(_redrawT)若_pending，会在拖动中途触发 renderMap(true)，
     与此处拖动重绘竞争、且用旧 keep 状态重建 DOM → 视图/疆域时序错位。
     拖动时间轴时先取消该 pending 重绘，保证一次拖动只有一条确定性重绘路径。 */
  if(_redrawT){clearTimeout(_redrawT);_redrawT=null;}
  /* V14.9：仅"拖动时间轴"期间用 rAF 合并（每帧最多重绘一次，杜绝几十次同步重绘卡顿）；
     其余场景（点朝代/播放/程序调用）立即同步渲染，避免后台标签页 rAF 被暂停导致画面滞后。 */
  if(changed||wChanged){ if(_scrub)scheduleRenderMap(); else renderMap(); }
  renderEraInfo();                   // V14：说明栏中外对照随年份实时更新（世界大事按距今排序）
  updateFocus(y);                    // V15.10：阶段特征 + 同年中外对照随年份联动
  buildAxis();                       // 游标/年份实时更新
}
function axisYear(ev){const ax=$('timeaxis');const r=ax.getBoundingClientRect();return Math.round(AXIS_Y0+(ev.clientX-r.left)/r.width*(AXIS_Y1-AXIS_Y0));}
function bind(){
  $('prev').onclick=()=>setEra(state.era-1);$('next').onclick=()=>setEra(state.era+1);$('play').onclick=togglePlay;
  $('search').oninput=ev=>doSearch(ev.target.value);
  /* 可拖动时间轴：按下/拖动 → 年份 → 相位（跨相位即重渲染，疆域连续变形） */
  const ax=$('timeaxis');
  ax.addEventListener('pointerdown',ev=>{_scrub=true;try{ax.setPointerCapture(ev.pointerId);}catch(e){}setPhaseByYear(axisYear(ev));});
  ax.addEventListener('pointermove',ev=>{if(_scrub)setPhaseByYear(axisYear(ev));});
  const axEnd=()=>{_scrub=false;flushRenderMap();};   // V14.9：松手补最后一帧
  ax.addEventListener('pointerup',axEnd);
  ax.addEventListener('pointercancel',axEnd);
  addEventListener('resize',buildAxis);
  $('speed').textContent=state.speed+'s';
  $('speed').onclick=()=>{const S=[1.2,2.2,3.2];state.speed=S[(S.indexOf(state.speed)+1)%S.length];store('ht_speed',''+state.speed);$('speed').textContent=state.speed+'s';if(state.timer){togglePlay();togglePlay();}};
  $('toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
  const onScroll=()=>{$('toTop').style.display=scrollY>600?'block':'none';};
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  /* V15.2：清除点燃的路线 */
  const _jc=$('jrClear');if(_jc)_jc.onclick=clearJourney;
  /* V15.2：悬浮「回到地图」——滚过地图区域后出现 */
  const bm=$('backMap');
  if(bm){
    bm.onclick=()=>{const mb=document.querySelector('.mapbox');if(mb)mb.scrollIntoView({behavior:'smooth',block:'center'});};
    addEventListener('scroll',()=>{
      const mb=document.querySelector('.mapbox');
      if(!mb)return;
      const past=mb.getBoundingClientRect().bottom<0;
      bm.style.display=past?'block':'none';
    },{passive:true});
  }
  $('zoomIn').onclick=()=>zoomAt(0,0,state.zoom*1.4);
  $('zoomOut').onclick=()=>zoomAt(0,0,state.zoom/1.4);
  $('resetView').onclick=()=>{state.zoom=4.97;state.pan={x:-2203,y:735};clampPan();applyView();scheduleRedraw();};
  $('globeView').onclick=()=>{state.zoom=1;state.pan={x:0,y:0};clampPan();applyView();scheduleRedraw();};
  /* V16.29 全屏看地图：用原生 Fullscreen API（系统 Esc/横屏旋转自动适配）。
     进入/退出后 svgK() 按新的 clientWidth 重算，重画底图并补一次精细重绘。 */
  const fsBtn=$('fullscreenBtn');
  if(fsBtn)fsBtn.onclick=()=>{
    const mb=document.querySelector('.mapbox');if(!mb)return;
    if(document.fullscreenElement){document.exitFullscreen();return;}
    const go=()=>{
      /* 保留原视图状态（像看图软件全屏一样），用户用已有的缩放/拖动手势看细节。
         svgK=clientWidth/1520 随全屏宽度自动换算，坐标不错位（已验证城池点 5/5 可见）。 */
      mb.classList.add('fs');
      const ex=document.createElement('button');
      ex.className='fs-exit';ex.textContent='✕ 退出全屏';
      ex.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else exitFs();};
      mb.appendChild(ex);
      requestAnimationFrame(()=>{applyView();drawBase();renderMap(true);});
    };
    const exitFs=()=>{
      mb.classList.remove('fs');const ex=mb.querySelector('.fs-exit');if(ex)ex.remove();
      requestAnimationFrame(()=>{applyView();drawBase();renderMap(true);});
    };
    mb._fsExit=exitFs;
    try{const p=mb.requestFullscreen?mb.requestFullscreen():null;
      if(p&&p.then)p.then(go).catch(()=>go());else go();}catch(e){go();}
  };
  document.addEventListener('fullscreenchange',()=>{
    const mb=document.querySelector('.mapbox');
    if(!document.fullscreenElement&&mb&&mb.classList.contains('fs')&&mb._fsExit)mb._fsExit();
  });
  addEventListener('resize',applyView);
  bindPan();
  initBase();                        /* V15.11：底图异步解码后首帧采样 */
  document.querySelectorAll('.mapctrl button[data-layer]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');renderMap(true);drawBase();});
  document.addEventListener('keydown',ev=>{
    const tag=(ev.target.tagName||'').toLowerCase();
    if(tag==='input'){if(ev.key==='Escape'){ev.target.value='';doSearch('');ev.target.blur();$('results').classList.remove('show');}return;}
    if(ev.key==='ArrowLeft'){ev.preventDefault();setEra(state.era-1);}
    else if(ev.key==='ArrowRight'){ev.preventDefault();setEra(state.era+1);}
    else if(ev.key===' '){ev.preventDefault();togglePlay();}
    else if(ev.key==='/'){ev.preventDefault();$('search').focus();}
    else if(ev.key==='Escape'){
      const rd=document.getElementById('reader');if(rd&&rd.classList.contains('show')){closeReader();}
      const qp=$('quotePop');if(qp)qp.style.display='none';$('results').classList.remove('show');hideTip();}
  });
}
/* V14.9 移动端章节导航：扫描 h2 生成横滑标签，点击平滑跳转，滚动时高亮当前章节 */
function buildSecNav(){
  const nav=$('secNav');if(!nav)return;
  /* 窄屏搜索框占位文案缩短（原长文案会被截断） */
  const s=$('search');
  if(s&&innerWidth<=820)s.placeholder='搜索：朝代 / 城池 / 大事 / 知识点';
  const hs=[...document.querySelectorAll('section > h2')];
  /* V16.45：栏目名映射——用短名，一屏均分不横滑 */
  const SHORT=['舆图','城池','世界史','知识库','阶段','行迹'];
  nav.style.setProperty('--nav-n',hs.length);
  nav.innerHTML=hs.map((h,i)=>{
    const raw=(h.textContent||'').replace(/^[一二三四五六七八九十]+、/,'');
    const txt=(SHORT[i]||raw.split(/\s{2,}|\s·|\s\d/)[0].trim().slice(0,4)).trim();
    return `<a data-i="${i}" title="${esc(raw.slice(0,24))}"><span class="navnum">${String(i+1).padStart(2,'0')}</span><span>${esc(txt)}</span></a>`;
  }).join('');
  const links=[...nav.querySelectorAll('a')];
  links.forEach(a=>a.onclick=()=>{
    const sec=hs[+a.dataset.i].closest('section');
    if(!sec)return;
    /* 章节切换用即时跳转：content-visibility 元素在平滑滚动过程中高度未定，
       长距离平滑滚动会让最终位置偏移；即时跳 + 一次校正更准。 */
    try{sec.scrollIntoView({behavior:'auto',block:'start'});}catch(e){sec.scrollIntoView();}
    setTimeout(()=>{try{sec.scrollIntoView({behavior:'auto',block:'start'});}catch(e){}},260);
    links.forEach(x=>x.classList.toggle('on',x===a));
  });
  // 滚动高亮
  let raf=0;
  const spy=()=>{
    if(raf)return; raf=requestAnimationFrame(()=>{
      raf=0;
      const y=innerHeight*0.28;
      let cur=0;
      hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<=y)cur=i;});
      links.forEach((a,i)=>a.classList.toggle('on',i===cur));
      // 让当前项滚进可视区
      const act=links[cur];
      if(act&&nav.scrollWidth>nav.clientWidth){
        const want=act.offsetLeft-nav.clientWidth/2+act.offsetWidth/2;
        if(Math.abs(nav.scrollLeft-want)>60)nav.scrollTo({left:Math.max(0,want),behavior:'smooth'});
      }
    });
  };
  window.addEventListener('scroll',spy,{passive:true});
}

/* ===== V15.1 新模块渲染 ===== */
/* V15.10 时间轴联动：当前年份 → 阶段特征 + 同年中外对照 */
function stageRange(s){
  const t=s.range||'';
  const nums=[...t.matchAll(/(前)?(\d{1,4})/g)].map(m=>(m[1]?-1:1)*(+m[2]));
  if(!nums.length)return [-9999,2100];
  if(nums.length===1)return t.includes('至今')?[nums[0],2100]:[-9999,nums[0]];
  return [nums[0],nums[1]];
}
function pickStage(y){
  const all=JS.stages||[];
  for(const g of ['中国','世界']){
    const hit=all.find(s=>s.group===g&&(()=>{const r=stageRange(s);return y>=r[0]&&y<=r[1];})());
    if(hit)return {g,s:hit};
  }
  return null;
}
function updateFocus(y){
  const box=$('stageFocus');if(!box)return;
  const hit=pickStage(y);
  if(!hit){box.innerHTML='';return;}
  const s=hit.s;
  const dims=[['政治',s.p],['经济',s.e],['文化',s.c],[hit.g==='中国'?'民族·对外':'中外关联',s.n]];
  const items=(KN||[]).filter(k=>k.cat==='中外对照').flatMap(k=>k.items||[]);
  const near=items.filter(x=>x.y!=null&&Math.abs(x.y-y)<=12)
                  .sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y)).slice(0,3);
  const ys=(y<0?'公元前 '+Math.abs(y):'公元 '+y)+' 年';
  box.innerHTML=`<div class="sf-head"><span class="sf-y">${ys}</span>
    <span class="sf-name">${hit.g}史 · ${esc(s.name)}（${esc(s.range)}）</span>
    <span class="sf-hint">随上方时间轴实时联动</span></div>
    <div class="sf-dims">${dims.map(d=>`<div class="sf-dim"><b>${d[0]}</b>${esc(d[1]||'')}</div>`).join('')}</div>
    <div class="sf-cmp"><span class="t">同年中外对照</span>
      ${near.length?near.map(x=>`<div class="sf-row"><span class="y">${esc(x.t)}</span><span class="cn">中国：${esc(x.cn)}</span><span class="wd">世界：${esc(x.world)}</span></div>`).join('')
        :'<div class="sf-empty">该年份附近暂无同年对照条目，拖动时间轴可见其他年份</div>'}
    </div>`;
  document.querySelectorAll('#stageCards .stage-card').forEach(n=>{
    const h=n.querySelector('h4');
    n.classList.toggle('on-focus',!!h&&h.textContent.includes(s.name));
  });
}
/* 五、阶段特征速查 */
function renderStages(){
  const box=$('stageCards');if(!box)return;
  const all=JS.stages||[];
  const g=state.stageFilter||'全部';
  const list=g==='全部'?all:all.filter(s=>s.group===g);
  let h='';
  let cur='';
  list.forEach(s=>{
    if(s.group!==cur){cur=s.group;h+=`<div class="tl-group">${cur==='中国'?'中国史':'世界史'}</div><div class="stage-grid">`;}
    h+=`<div class="stage-card">
      <h4>${esc(s.name)}<em>${esc(s.range)}</em></h4>
      <div class="st-tag">${esc(s.tag||'')}</div>
      <div class="stage-dim"><span class="k">政治</span><span class="v">${esc(s.p)}</span></div>
      <div class="stage-dim e"><span class="k">经济</span><span class="v">${esc(s.e)}</span></div>
      <div class="stage-dim c"><span class="k">文化</span><span class="v">${esc(s.c)}</span></div>
      <div class="stage-dim n"><span class="k">${s.group==='中国'?'民族·对外':'中外关联'}</span><span class="v">${esc(s.n)}</span></div>
      ${(s.quotes&&s.quotes.length)?`<div class="st-quotes">${s.quotes.map(q=>`<div class="st-q">「${esc(q.t)}」<i>${esc(q.s||'')}</i></div>`).join('')}</div>`:''}
      ${(s.exam&&s.exam.length)?`<div class="st-exam"><span class="t">常见考法</span>${s.exam.map(e=>`<span class="x">${esc(e)}</span>`).join('')}</div>`:''}
      <button class="stage-goto" data-sy="${s.y}">在地图上看这一时期的疆域 ▸</button>
    </div>`;
  });
  h+='</div>';
  box.innerHTML=h;
  /* V15.10：筛选切换重建卡片后，恢复当前年份高亮 */
  updateFocus(currentAxisYear());
  /* V15.2：点「在地图上看这一时期的疆域」→ 切到对应年份并定位中国区域 */
  box.querySelectorAll('.stage-goto').forEach(n=>n.onclick=()=>{
    const y=+n.dataset.sy;
    setPhaseByYear(y);
    setTimeout(()=>{
      state.zoom=4.4;state.pan.x=-1500;state.pan.y=280;
      clampPan();applyView();scheduleRedraw();
      const mb=document.querySelector('.mapbox');
      if(mb)mb.scrollIntoView({behavior:'smooth',block:'center'});
    },80);
  });
}
function renderStageFilters(){
  const box=$('stageFilters');if(!box)return;
  const cats=['全部','中国','世界'];
  box.innerHTML=cats.map(c=>`<div class="fbtn${(state.stageFilter||'全部')===c?' on':''}" data-g="${c}">${c==='全部'?'全部':c+'史'}</div>`).join('');
  box.querySelectorAll('.fbtn').forEach(n=>n.onclick=()=>{state.stageFilter=n.dataset.g;renderStageFilters();renderStages();});
}
/* 六、历史行迹：按钮组 + 详情面板 + 地图路线（V15.7：知识点 / 教材引用 / 关联专题） */
function renderJourneyDetail(cur){
  const box=$('journeyPanel');if(!box)return;
  const kn=cur.knowledge||[];
  const tps=cur.topics||[];
  box.innerHTML=`<div class="jr-card">
    <div class="jr-head"><h4>${esc(cur.name)}</h4><span class="yr">${esc(cur.era)} · ${esc(cur.years)}</span>
      <button class="jr-goto" id="jrGoto">在地图上点燃 ▸</button></div>
    ${cur.quote?`<blockquote class="jr-quote">${esc(cur.quote)}</blockquote>`:''}
    <p class="jr-desc">${esc(cur.desc)}</p>

    ${kn.length?`<div class="jr-sec"><span class="jr-sec-t">沿线知识点 · ${kn.length} 条（点专题名可跳知识库）</span>
      <div class="jr-kns">${kn.map((k,i)=>`<div class="jr-kn">
        <b>${esc(k.t)}</b><span>${esc(k.d)}</span>
        ${k.q?`<em>教材：${esc(k.q)}</em>`:''}
        ${(k.kb&&k.kb.length)?`<div class="jr-kb">${k.kb.map(ix=>{
          const kk=(KN||[])[ix];
          return kk?`<button class="jr-kbtn" data-kb="${ix}">${esc(kk.title.replace(/^专题[一二三四五六七八九十]+·/,''))}</button>`:'';
        }).join('')}</div>`:''}
      </div>`).join('')}</div></div>`:''}

    ${tps.length?`<div class="jr-sec"><span class="jr-sec-t">关联专题</span>
      <div class="jr-tps">${tps.map(t=>`<button class="jr-tp" data-jt="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`:''}

    <div class="jr-sec"><span class="jr-sec-t">途经 ${cur.pts.length} 站 · 点任一站定位到地图，并在下方反查关联专题</span>
      <div class="jr-stops">${cur.pts.map((p,i)=>`<div class="jr-stop" data-jl="${p[1]},${p[2]}" data-ji="${i}">
        <span class="n">${i+1}. ${esc(p[0])}</span>
        <span class="d">${esc(p[3]||'')}${p[4]?`<em class="jr-ev">${esc(p[4])}</em>`:''}${p[5]?`<i class="jr-qs">${esc(p[5])}</i>`:''}</span>
      </div>`).join('')}</div></div>
    <div id="jrStopRel"></div>

    <div class="jr-map-tip">📍 点「在地图上点燃」：自动切到该时期 → 描出整条路线 → 缩放到刚好装下全程。起点为绿、终点为红。</div>
  </div>`;
  const go=$('jrGoto');
  if(go)go.onclick=()=>igniteJourney(cur);
  /* 点站点 → 定位该地并脉冲 */
  box.querySelectorAll('.jr-stop[data-jl]').forEach(n=>{
    n.onclick=()=>{
      const [lo,la]=n.dataset.jl.split(',').map(Number);
      focusMap(lo,la,5.2);setTimeout(()=>pulseAt(lo,la,cur.tint),260);
      showStopRel(cur,n.dataset.ji!=null?+n.dataset.ji:0);
    };
  });
  /* 关联专题 → 跳到知识库并高亮匹配卡片 */
  box.querySelectorAll('.jr-tp,.jr-kbtn').forEach(n=>n.onclick=()=>{
    const kw=n.dataset.jt||null;
    const ix=n.dataset.kb!=null?+n.dataset.kb:null;
    const s=$('search');
    if(ix!=null){
      const kk=(KN||[])[ix];
      if(s&&kk){s.value=kk.title;s.dispatchEvent(new Event('input'));}
    }else if(s&&kw){s.value=kw;s.dispatchEvent(new Event('input'));}
    const c=$('cards');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
/* V15.10 站点反查：站点名/事件 → 关联知识卡（路线自带索引 + 地图锚点 + 关键词打分） */
const STOP_ALIAS={'长安':'西安','咸阳':'西安','洛阳':'洛阳','建康':'南京','临安':'杭州','大都':'北京','蓟城':'北京','开封':'东京','敦煌':'西安'};
function relatedCardsForStop(cur,idx){
  const p=(cur.pts||[])[idx];if(!p)return [];
  const name=p[0]||'',text=[p[3],p[4],p[5]].filter(Boolean).join(' ');
  const out=[],seen=new Set();
  const add=i=>{if(i>=0&&i<(KN||[]).length&&!seen.has(i)){seen.add(i);out.push(i);}};
  (cur.knowledge||[]).forEach(k=>(k.kb||[]).forEach(add));
  const alias=STOP_ALIAS[name]||name;
  KN.forEach((k,i)=>{if(k.site&&(k.site===alias||k.site===name))add(i);});
  const words=[name,...(text.match(/[\u4e00-\u9fa5]{2,4}/g)||[])].filter(w=>w&&w.length>=2);
  KN.forEach((k,i)=>{
    const title=k.title||'',body=(k.points||[]).join(' ');
    let sc=0;words.forEach(w=>{if(title.includes(w))sc+=3;else if(body.includes(w))sc+=1;});
    if(sc>=2)add(i);
  });
  return out.slice(0,6);
}
function showStopRel(cur,idx){
  const box=$('jrStopRel');if(!box)return;
  const p=(cur.pts||[])[idx];if(!p)return;
  const ids=relatedCardsForStop(cur,idx);
  box.innerHTML=`<div class="jr-sec"><span class="jr-sec-t">「${esc(p[0])}」关联专题 · ${ids.length} 张（点标题跳知识库）</span>
    ${ids.length?`<div class="jr-tps">${ids.map(i=>`<button class="jr-kbtn" data-kb="${i}">${esc(KN[i].title)}</button>`).join('')}</div>`
      :'<div class="sf-empty">该站点暂无直接关联的知识卡，可用上方「沿线知识点」跳转</div>'}</div>`;
  box.querySelectorAll('.jr-kbtn').forEach(n=>n.onclick=()=>{
    const ix=+n.dataset.kb,kk=(KN||[])[ix],s=$('search');
    if(s&&kk){s.value=kk.title.split('·').pop();s.dispatchEvent(new Event('input'));}
    const c=$('cards');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
function renderJourneys(){
  const all=JS.journeys||[];
  if(!all.length)return;
  const cur=all.find(j=>j.id===state.journeyId)||all[0];
  renderJourneyDetail(cur);
  renderJourneyFilters(state.journeyId);
  /* 初始不在地图上画线（保持地图干净）；只有用户主动点燃才由 renderMap 一并绘制 */
  if(state.journeyId){renderMap(true);setJourneyBanner(cur);}
}
function renderJourneyFilters(activeId){
  const box=$('journeyFilters');if(!box)return;
  const act=activeId===undefined?state.journeyId:activeId;
  const all=JS.journeys||[];
  box.innerHTML=all.map(j=>`<button class="jr-btn${j.id===act?' on':''}" data-j="${j.id}">${esc(j.name)}</button>`).join('');
  box.querySelectorAll('.jr-btn').forEach(n=>n.onclick=()=>{
    const j=all.find(x=>x.id===n.dataset.j);
    if(j)igniteJourney(j);   /* V15.2：切换即点燃并定位到地图 */
  });
}
/* 在地图 SVG 上叠加路线层（独立 <g>，不参与 renderMap 重建）
   ignite=true 时播放"点燃"动画：路线由起点描出、站点依次弹出、起点脉冲一次 */
/* V15.6 渲染路线叠加层（仅在这一层内重绘，主图不动） */
function renderOverlay(){
  const ov=$('mapOverlay');if(!ov)return;
  const j=state.journeyId?(JS.journeys||[]).find(x=>x.id===state.journeyId):null;
  if(!j){ov.innerHTML='';return;}
  ov.innerHTML=journeySVG(j);
  bindJourneyStops(j);
  /* 叠加层要跟随当前视图（初次渲染/切换路线时同步一次） */
  const k=svgK();
  ov.style.transform=`translate(${(state.pan.x*k).toFixed(1)}px,${(state.pan.y*k).toFixed(1)}px) scale(${state.zoom})`;
}
/* V15.5 行迹：静态 SVG 构建（供叠加层使用）
   V15.7 美化：起点/终点特殊标记 + 序号内嵌圆内 + 主线加粗分层 */
function journeySVG(j){
  if(!j)return '';
  const pts=j.pts.map(p=>proj(p[1],p[2]));
  const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  const last=pts.length-1;
  const rd=sw(8.6), rdS=sw(11);
  const dots=pts.map((p,i)=>{
    const isEnd=(i===0||i===last);
    const r=isEnd?rdS:rd;
    const fill=isEnd?(i===0?'#3f7a6b':'#9e2a2b'):'#fffdf6';
    const txt=isEnd?'':`<text x="${p[0].toFixed(1)}" y="${(p[1]+parseFloat(sw(3.4))).toFixed(1)}" text-anchor="middle"
        font-size="${fz(10.4)}" font-weight="700" fill="${j.tint}"
        style="font-family:'Songti SC',SimSun,serif;pointer-events:none">${i+1}</text>`;
    const label=isEnd?`<text x="${p[0].toFixed(1)}" y="${(p[1]+parseFloat(sw(3.6))).toFixed(1)}" text-anchor="middle"
        font-size="${fz(10)}" font-weight="700" fill="#fffdf6"
        style="font-family:'Songti SC',SimSun,serif;pointer-events:none">${i===0?'起':'终'}</text>`:'';
    return `<circle class="jr-stop-dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"
        fill="${fill}" stroke="${i===0?'#2c5c50':'#fffdf6'}" stroke-width="${sw(2.2)}" data-ji="${i}"
        style="pointer-events:auto;cursor:pointer"/>`
      + `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="none"
        stroke="${j.tint}" stroke-width="${sw(1.2)}" opacity=".55" style="pointer-events:none"/>`
      + txt + label;
  }).join('');
  /* 浅色底衬 + 主色虚线双层，任何地形都醒目 */
  return `<g id="journeyLayer" style="pointer-events:none">`
    + `<path d="${d}" fill="none" stroke="#fdf9ee" stroke-width="${sw(6)}" stroke-opacity=".92"
        stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path class="jr-line-main" d="${d}" fill="none" stroke="${j.tint}" stroke-width="${sw(2.7)}" stroke-opacity=".98"
        stroke-dasharray="${sw(8)} ${sw(5)}" stroke-linecap="round" stroke-linejoin="round"/>`
    + dots
    + `</g>`;
}
/* 站点交互：悬停看「序号+地名+说明」，点击定位 */
function bindJourneyStops(j){
  const g=document.querySelector('#mapOverlay #journeyLayer');if(!g||!j)return;
  g.querySelectorAll('.jr-stop-dot').forEach(dot=>{
    const i=+dot.dataset.ji, p=j.pts[i];
    if(!p)return;
    dot.addEventListener('mouseenter',ev=>tip(`<b>${i+1}. ${esc(p[0])}</b><br><span style="opacity:.8">${esc(p[3]||'')}</span><br><span style="opacity:.6;font-size:10px">点击定位到此</span>`,ev));
    dot.addEventListener('mouseleave',hideTip);
    dot.addEventListener('click',ev=>{
      ev.stopPropagation();hideTip();
      focusMap(p[1],p[2],6);setTimeout(()=>pulseAt(p[1],p[2],j.tint),300);
      showStopRel(j,i);   /* V15.10：地图站点同步反查关联专题 */
      setTimeout(()=>{const r=$('jrStopRel');if(r)r.scrollIntoView({behavior:'smooth',block:'nearest'});},160);
    });
  });
}
/* 点燃动画：只播放一次（Web Animations，重建不会自动重播 → 不闪）。
   节奏比 V15.2 放慢：描线 1.6s、站点每 150ms 一个，符合"别太快"的反馈。 */
function animateJourney(){
  const g=document.querySelector('#mapOverlay #journeyLayer');if(!g)return;
  const line=g.querySelector('.jr-line-main');
  if(line&&line.animate){
    let len=1000;
    try{len=line.getTotalLength()}catch(e){}
    line.animate([
      {strokeDashoffset:len,strokeOpacity:0},
      {strokeDashoffset:0,strokeOpacity:.98}
    ],{duration:5000,easing:'linear',fill:'forwards'});   /* V16.26：郑和这类行迹描线 2.8s→5s，看得清走法 */
  }
  g.querySelectorAll('.jr-stop-dot').forEach((d,i)=>{
    if(d.animate)d.animate([
      {opacity:0,transform:'scale(.2)'},
      {opacity:1,transform:'scale(1)'}
    ],{duration:640,delay:2200+i*440,easing:'cubic-bezier(.34,1.5,.64,1)',fill:'both'});   /* V16.26：站点按新描线时长对齐 */
  });
}
/* ===== V15.2 地图联动核心 =====
   focusMap：把某一经纬度定位到视口中心（可按范围 bbox 自适应缩放）
   igniteJourney：点燃路线（描线动画）→ 按 bbox 定位 → 平滑滚到地图
   原则：只加临时元素（脉冲环），动画结束即清，避免地图臃肿。 */
function centerOn(vx, vy, zoom){
  const z=Math.min(MAX_ZOOM,Math.max(1,zoom));
  state.zoom=z;
  state.pan.x=-(vx-760)*z;
  state.pan.y=-(vy-420)*z;
  clampPan();applyView();scheduleRedraw();
  /* 布局过渡期 clientWidth 可能未稳定，等布局落定再按最终宽度校正一次位移 */
  setTimeout(()=>{applyView();},360);
}
function focusMap(lon,lat,zoom){
  const v=proj(lon,lat);
  centerOn(v[0],v[1],zoom||4.5);
  const box=document.querySelector('.mapbox');
  if(box)box.scrollIntoView({behavior:'smooth',block:'center'});
}
/* 按经纬度范围自适应：让整条路线落在地图视口内 */
function focusBBox(lon0,lon1,lat0,lat1){
  const a=proj(lon0,lat1), b=proj(lon1,lat0);       // a=左上, b=右下
  const w=Math.max(24,Math.abs(b[0]-a[0])), h=Math.max(24,Math.abs(b[1]-a[1]));
  /* 留边距（视口 79%×76%），zoom 上限 6.2，保证整条路线连首尾都看得见 */
  const z=Math.min(6.2,Math.max(1.05,Math.min(1200/w,640/h)));
  centerOn((a[0]+b[0])/2,(a[1]+b[1])/2,z);
  const box=document.querySelector('.mapbox');
  if(box)box.scrollIntoView({behavior:'smooth',block:'center'});
}
/* 脉冲环：在某个 viewBox 坐标处闪一下，2.6s 后移除（不常驻）。
   V15.6：改用 transform/opacity 动画（合成友好），不再用 SMIL <animate> 逐帧重算属性。 */
function pulseAt(lon,lat,tint){
  const svg=$('mapOverlay')||document.querySelector('#map svg');if(!svg)return;
  const [x,y]=proj(lon,lat);
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('class','map-pulse');
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));
  c.setAttribute('r',sw(10));
  c.setAttribute('fill','none');
  c.setAttribute('stroke',tint||'#9e2a2b');
  c.setAttribute('stroke-width',sw(2.4));
  c.style.transformBox='fill-box';
  c.style.transformOrigin='center';
  g.appendChild(c);
  g.style.pointerEvents='none';
  svg.appendChild(g);
  if(c.animate){
    c.animate([
      {transform:'scale(.35)',opacity:.95},
      {transform:'scale(4.2)',opacity:0}
    ],{duration:1400,easing:'ease-out',iterations:1,fill:'forwards'});
  }
  setTimeout(()=>{try{g.remove()}catch(e){}},2800);
}
/* V15.2 路线提示条：点燃后在地图上方显示「当前路线 + 清除」，避免点燃后无法撤销 */
function setJourneyBanner(j){
  const bar=$('jrActive'),nm=$('jrActiveName');
  if(!bar)return;
  if(j){bar.classList.add('on');if(nm)nm.textContent=j.name;}
  else{bar.classList.remove('on');if(nm)nm.textContent='';}
}
function clearJourney(){
  state.journeyId=null;
  setJourneyBanner(null);
  hideTip();
  /* V15.5：路线层现在由 renderMap 一并构建，重绘一次即移除 */
  renderMap(true);
  document.querySelectorAll('.jr-btn.on').forEach(b=>b.classList.remove('on'));
}
/* 点燃行迹：切到对应时期 → 描线动画 → bbox 定位 → 滚动到地图 */
function igniteJourney(j){
  if(!j)return;
  if(j.y!=null)setPhaseByYear(j.y);        // 自动切到该路线所处时期
  state.journeyId=j.id;
  flushRenderMap();                        // V15.5：同步出帧，路线与地图同帧出现（不等 rAF）
  setJourneyBanner(j);
  renderJourneyFilters();
  renderJourneyDetail(j);
  const lons=j.pts.map(p=>p[1]), lats=j.pts.map(p=>p[2]);
  setTimeout(()=>{
    focusBBox(Math.min(...lons),Math.max(...lons),Math.min(...lats),Math.max(...lats));
    /* 等 focusBBox 引起的重绘（240ms）落定即播放，不必再拖到 640ms。
       V15.8：标了 still 的路线（丝绸之路）不做描线动画——就是一条静止的线。 */
    setTimeout(()=>{
      if(!j.still)animateJourney();
      pulseAt(j.pts[0][1],j.pts[0][2],j.tint);
    },360);
  },140);
}

/* V15.2 知识点 → 地图：把「先秦·秦汉」这类时期文本映射到代表年份 */
const ERA_YEAR_RULES=[
 [/新中国|共和国|现代中国/,1975],[/民国|北洋|辛亥/,1925],[/晚清|清末|近代前期/,1880],
 [/明清|明朝|清朝|明|清/,1600],[/宋元|宋|元|辽|金|西夏/,1100],
 [/隋唐|隋|唐/,700],[/魏晋|南北朝|三国|晋/,400],
 [/秦汉|秦|汉/,-100],[/先秦|夏|商|周|春秋|战国/,-400],
 [/古代|上古|古希腊|罗马/, -300],[/中古|中世纪/,1000],
 [/近代|文艺复兴|工业革命/,1800],[/现代|二战后|冷战/,1970],
];
function eraTextToYear(t){
  if(!t)return null;
  for(const [re,y] of ERA_YEAR_RULES)if(re.test(t))return y;
  return null;
}
/* V16.0：知识→地图联动信息卡（地点 / 时期 / 出处 / 返回知识卡） */
function showLinkCard(o){
  const card=$('linkCard');if(!card)return;
  $('siteCard')?.classList.remove('show');
  const yTxt=o.year!=null?(o.year<0?'公元前'+(-o.year)+'年':'公元'+o.year+'年'):'—';
  const src=(o.sources||[]).map(s=>s.book?(s.sourceType==='quote'||s.sourceType==='compare'?`${s.book}${s.loc?'·'+s.loc:''}`:`${s.book}·第${s.lesson||''}课 ${s.title||''}`):'').filter(Boolean).slice(0,2).join('；');
  card.innerHTML=`<span class="lc-close" title="关闭">×</span>
    <div class="lc-kicker">知识点 · 地图联动</div>
    <h4>${esc(o.title||'知识点')}</h4>
    <div class="lc-row"><span class="lb">地点</span><span class="vl">${esc(o.place||'—')}</span></div>
    <div class="lc-row"><span class="lb">时期</span><span class="vl">${esc(o.era||'—')}${o.year!=null?'（'+yTxt+'）':''}</span></div>
    ${src?`<div class="lc-src">教材出处：${esc(src)}</div>`:''}
    <span class="lc-back">← 返回知识卡</span>`;
  card.classList.add('show');
  card.querySelector('.lc-close').onclick=()=>card.classList.remove('show');
  card.querySelector('.lc-back').onclick=()=>{
    card.classList.remove('show');
    const t=document.querySelector(`[data-k="k${o.kIdx}"]`);
    if(t)t.scrollIntoView({behavior:'smooth',block:'center'});
  };
}
/* 跳转到地图并定位（年份 + 可选经纬度 / 城池）；带知识卡信息时显示联动卡 */
function gotoMap(opts){
  const o=opts||{};
  if(o.year!=null)setPhaseByYear(o.year);
  const c=siteCoord(o.site);
  if(c){
    setTimeout(()=>{
      focusMap(c[0],c[1],5.4);
      setTimeout(()=>{pulseAt(c[0],c[1],'#2f6b5e');if(o.title)showLinkCard(o);},260);
    },90);
    return;
  }
  setTimeout(()=>{
    state.zoom=4.4;state.pan.x=-1500;state.pan.y=280;
    clampPan();applyView();scheduleRedraw();
    const mb=document.querySelector('.mapbox');
    if(mb)mb.scrollIntoView({behavior:'smooth',block:'center'});
    if(o.title)setTimeout(()=>showLinkCard(o),300);
  },90);
}

function init(){
  renderDynasties();renderEraInfo();renderMap();renderWorldTopics();renderFilters();initViewSwitch();renderCards();
  renderStageFilters();renderStages();updateFocus(currentAxisYear());renderJourneys();   /* V15.1 新模块 */
  bind();buildAxis();calibrateView();
  buildSecNav();   /* V14.9 移动端章节导航 */
  /* V14.9：首屏渲染完成后淡出载入提示（同步设置，避免 rAF 在后台/异常时不执行导致遮罩残留） */
  const _boot=$('boot');
  if(_boot){
    _boot.classList.add('out');
    _boot.style.opacity='0';
    _boot.style.pointerEvents='none';
    setTimeout(()=>{try{_boot.remove()}catch(e){}},420);
  }
}
init();

/* ===== Web版：疆域/世界政区/底图 后台加载（首屏已秒开） =====
   V16.20 并行竞速（瓶颈2b）：全部源（gcore + fastly + 本地 Pages）同时开跑，
   任一源结果通过 validator 即胜出并 abort 其余（AbortController 统一持有）；
   竞速集合永远含本地 Pages 源（防死守则）；全员 reject 自动退回旧串行逐源兜底
   （trySources 原语义），再失败才显示重试 UI。
   phases 与 wpol 独立应用（allSettled 式，修审计弱点① all-or-nothing 连坐）：
   wpol 三源全挂只缺世界政区层，疆域照常渲染。
   底图改 fetch+blob+objectURL 并加单源超时 20s（旧 Image 无超时，连接僵死可数分钟
   不报错——修审计弱点②）；数据分片 fetchpriority=high、底图 low，H2 让关键数据先占管道。
   V16.6：DATA_VER 由内容哈希生成并写进文件名（phases_<ver>.json.gz），
   jsDelivr 对 ?query 不参与缓存，只有换路径才能强制回源，杜绝旧版锁死。 */
(function loadGeo(){
  const box=document.querySelector('.mapbox');
  if(!box)return;
  const DATA_VER='35b6ca0574';
  /* 三源并行（V16.20 前：串行快源优先）；本地 Pages 必须在集合内（防死守则） */
  const BASES=[
    'https://gcore.jsdelivr.net/gh/tansuanna1105/history-atlas@main/data/',
    'https://fastly.jsdelivr.net/gh/tansuanna1105/history-atlas@main/data/',
    'data/'];
  const U=function(base,name){return base+name;};
  const tip=document.createElement('div');
  tip.className='geo-tip';
  box.appendChild(tip);
  const setTip=function(htm){tip.innerHTML=htm;};
  const spin='<span class="geo-spin"></span> ';
  setTip(spin+'首朝疆域已显示 · 完整数据加载中…');

  /* gzip 解压（浏览器原生，省 72% 流量；不支持则回退原始 JSON） */
  const supportsGz=(typeof DecompressionStream!=='undefined');
  /* 用 arrayBuffer 解压，不依赖 r.body（某些响应 body 为 null，导致 .stream is not a function） */
  const gunzip=function(ab){
    var ds=new DecompressionStream('gzip');
    var blob=new Blob([ab]);
    return new Response(blob.stream().pipeThrough(ds)).text();
  };
  const TRY_TIMEOUT=35000;   /* JSON 单源 35s 上限（超时真正 abort 连接） */
  const IMG_TIMEOUT=20000;   /* V16.20 底图单源 20s 上限（修审计弱点②） */
  /* 带 AbortController 的 fetch：ctrl 可由竞速器传入（胜者 abort 败者），也可内部自建。
     cache 语义：JSON 与底图文件名均带内容哈希（V16.20 起底图同版式哈希命名），
     皆属不可变资源，force-cache 安全（天然防陈旧）。 */
  const fetchTimed=function(url,ms,ctrl,prio,cacheMode){
    var own=null;
    if(!ctrl&&typeof AbortController!=='undefined'){own=new AbortController();ctrl=own;}
    var timer=setTimeout(function(){try{ctrl.abort();}catch(e){}},ms);
    var opt={cache:cacheMode||'default'};
    if(ctrl)opt.signal=ctrl.signal;
    if(prio)opt.fetchpriority=prio;
    return fetch(url,opt).then(function(r){
      clearTimeout(timer); return r;
    },function(e){clearTimeout(timer);throw e;});
  };
  /* 串行逐源兜底（V16.6 语义原样保留：并行竞速全败后的第二机会） */
  const trySources=function(task){
    return new Promise(function(resolve,reject){
      var i=0, lastErr=null;
      const next=function(){
        if(i>=BASES.length){reject(lastErr||Error('all sources failed'));return;}
        var base=BASES[i++];
        task(base).then(resolve).catch(function(e){lastErr=e;console.warn('[geo] source fail',base,e);next();});
      };
      next();
    });
  };
  /* V16.20 并行竞速：所有源在错峰窗口内并行开跑（快网下三源同时起跑会齐头并进到
     同一毫秒完成，败者 abort 省不到带宽——实测白下 ~0.9MB；轻微错峰让首选源通常
     干净取胜，慢源延后作兜底）。先通过 validator 的源胜出并 abort 其余；
     全员 reject 才 reject（由外层 race 退回串行兜底）。validator 不过=该源出局。
     错峰不破坏防死守则：三源仍在集合内、仍并行（窗口重叠）、本地源最迟 1.2s 起跑。 */
  const RACE_DELAYS=[0,350,1200];
  const raceAny=function(buildTask,validator){
    return new Promise(function(resolve,reject){
      const ctrls=[];let done=false,left=BASES.length;
      const abortAll=function(){ctrls.forEach(function(c){try{c.abort();}catch(e){}});};
      BASES.forEach(function(base,ix){
        let killed=false;
        const start=function(){
          if(done||killed)return;
          let ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
          if(ctrl)ctrls.push(ctrl);
          let p;
          try{p=buildTask(base,ctrl);}catch(e){p=Promise.reject(e);}
          p.then(function(v){
            if(done)return;
            if(validator&&!validator(v))throw new Error('bad payload');
            done=true;abortAll();resolve(v);
          }).catch(function(e){
            if(done)return;
            left--;
            console.warn('[geo] source fail',base,(e&&e.message)||e);
            if(left===0){done=true;abortAll();reject(e);}
          });
        };
        const delay=RACE_DELAYS[ix]||0;
        if(delay)setTimeout(function(){killed=killed||done;if(!killed)start();else left--;},delay);
        else start();
      });
    });
  };
  /* 竞速 + 串行兜底（防死守则：竞速集合含本地源 + 全员 reject 退回串行 trySources） */
  const race=function(buildTask,validator){
    return raceAny(buildTask,validator).catch(function(firstErr){
      console.warn('[geo] parallel race failed, fallback serial',(firstErr&&firstErr.message)||firstErr);
      return trySources(function(base){return buildTask(base,null);});
    });
  };
  /* JSON 任务：gz 优先（体积小 3~4 倍），仅 gz 明确 404 才回退同源原始 json；
     超时/网络错误直接换源（V16.6 语义）。 */
  const jsonTask=function(name,validator){
    const getJSON=function(url,asGz,ctrl){
      return fetchTimed(url,TRY_TIMEOUT,ctrl,'high','force-cache').then(function(r){
        if(!r.ok){var e=new Error('HTTP '+r.status);e.gz404=(asGz&&r.status===404);throw e;}
        if(asGz&&supportsGz)return r.arrayBuffer().then(function(ab){return gunzip(ab);}).then(function(t){return JSON.parse(t);});
        return r.json();
      });
    };
    return function(base,ctrl){
      var chain;
      if(supportsGz){
        /* V16.6：gz 文件名带内容哈希（phases_<ver>.json.gz），路径变化强制 CDN 回源。
           仅 gz 明确 404 才回退同源原始 json；超时/网络错误直接换下一源。 */
        const gzName=name.replace('.json','_'+DATA_VER+'.json.gz');
        chain=getJSON(U(base,gzName),true,ctrl).catch(function(e){
          if(e&&e.gz404)return getJSON(U(base,name),false,ctrl);
          throw e;
        });
      }else{
        chain=getJSON(U(base,name),false,ctrl);
      }
      return chain.then(function(d){
        if(!validator(d))throw new Error('bad payload');
        return d;
      });
    };
  };
  /* V16.20 底图任务：fetch+blob+objectURL（可超时可 abort），结果 URL 直接可给 Image.src。
     文件名带 DATA_VER 内容哈希 → 不可变资源，cache:'force-cache' 安全（免再验证）。 */
  const imgTask=function(name){
    return function(base,ctrl){
      return fetchTimed(U(base,name),IMG_TIMEOUT,ctrl,'low','force-cache').then(function(r){
        if(!r.ok)throw new Error('HTTP '+r.status);
        return r.blob();
      }).then(function(b){
        return new Promise(function(res,rej){
          const u=URL.createObjectURL(b);
          const im=new Image();
          im.onload=function(){res(u);};
          im.onerror=function(){URL.revokeObjectURL(u);rej(Error('img decode fail'));};
          im.src=u;
        });
      });
    };
  };
  const okPhases=function(d){return d&&Array.isArray(d)&&d.length>100;};
  const okWpol=function(d){return d&&d.years&&d.years.length>10;};

  /* V16.20：phases 与 wpol 独立应用（修审计弱点①）——谁先到手先用谁；
     wpol 全挂只是世界政区层缺席，疆域照常渲染；phases 一到即收提示、地图可用。 */
  const applyPhases=function(ph){
    JS.phases=ph;
    PH=Object.fromEntries(ph.map(function(p){return [p.s,p];}));
    AXIS_Y0=Math.min.apply(null,ph.map(function(p){return p.f;}));
    AXIS_Y1=Math.max.apply(null,ph.map(function(p){return p.t;}).concat((JS.eras||[]).map(function(e){return e.to;})));
    renderMap(); buildAxis(); calibrateView();
    if(state.journeyId){try{igniteJourney(JOURNEYS.find(function(j){return j.id===state.journeyId;}));}catch(e){}}
  };
  const applyWpol=function(wp){
    JS.wpol=wp;renderMap(true);   /* keep=true：不收用户已打开的卡 */
  };
  const hideTip=function(){tip.classList.add('gone');setTimeout(function(){try{tip.remove();}catch(e){}},450);};
  const showRetry=function(){
    setTip('⚠ 地图数据加载失败（网络原因）· <a href="javascript:void(0)" id="geoRetry" style="color:var(--cinnabar);text-decoration:underline">点击重试</a> · 知识内容不受影响');
    var btn=document.getElementById('geoRetry');
    if(btn)btn.onclick=function(){tip.remove();location.reload();};
  };
  race(jsonTask('phases.json',okPhases),okPhases).then(function(ph){
    applyPhases(ph);
    hideTip();   /* 疆域一到地图即可用，立即收起提示；底图后台补画不阻塞 */
  }).catch(function(e){
    showRetry();console.error('[geo] phases',e);
  });
  race(jsonTask('wpol.json',okWpol),okWpol).then(applyWpol)
    .catch(function(e){console.warn('[geo] wpol unavailable（疆域渲染不受影响）',e);});

  /* V16.3：首屏只内嵌 140KB 低清底图（打开即有山形，零网络等待）；
     低清兜底保证：即使 CDN 全失败也只是略糊，绝不退化成纯色块。
     V16.20（瓶颈3）：高清全球图照旧立即竞速；中国 DEM（cn_hires）延后到
     zoom≥6 交互或空闲 ~9s 再拉——先让带宽给疆域数据分片，拉到前低清自然过渡。 */
  try{
    JS.worldBase={src:'./world_thumb.webp',w:4560,h:2280};
    JS.cnBase={src:''};   /* V16.20：中国 DEM 延后注入 */
    initBase();                         /* V15.11：worldBase 就绪后再启动 canvas 底图 */
    if(JS.phases&&JS.phases.length)renderMap();
  }catch(e){console.warn('[base]',e);}
  let cnState=0;   /* 0=未拉 1=进行中 2=完成（失败回 0，至多重试 3 次） */
  let cnTries=0;
  const fetchCn=function(){
    if(cnState||cnTries>=3)return;
    cnTries++;cnState=1;
    race(imgTask('cn_hires_'+DATA_VER+'.webp'),null).then(function(u){
      cnState=2;JS.cnBase={src:u};
      const ci=new Image();
      ci.onload=function(){_cnImg=ci;drawBase();};
      ci.src=u;
      console.log('[base] cn_hires ready');
    }).catch(function(e){
      cnState=0;
      console.warn('[base] cn_hires unavailable, keep low-res world',e);
    });
  };
  /* 高清全球底图竞速：与疆域数据并行，谁先到用谁；失败保留低清兜底 */
  race(imgTask('world_'+DATA_VER+'.webp'),null).then(function(u){
    const hi=new Image();
    hi.onload=function(){_baseImg=hi;drawBase();};
    hi.src=u;
    console.log('[base] HD world ready');
    setTimeout(fetchCn,9000);           /* 空闲 ~9s 后拉中国 DEM */
  }).catch(function(e){console.warn('[base] HD world unavailable, keep low-res thumb',e);});
  /* zoom≥6 用户交互即拉（不等空闲）；滚轮外 pinch/dblclick 落在 commitView 重绘，
     空闲定时器兜底，无需逐事件挂钩 */
  const zoomProbe=function(){if(state.zoom>=6)fetchCn();};
  addEventListener('wheel',zoomProbe,{passive:true});
})();

;window.__ATLAS_APP_READY__=1;