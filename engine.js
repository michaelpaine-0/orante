/* Orante calendar engine (1962 Missal, 1960 rubrics). Generated from app/index.html by tools: do not edit here. */
(function(){
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const ROMAN=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV","XXV","XXVI","XXVII","XXVIII"];
const D=(y,m,d)=>new Date(y,m-1,d);
const add=(dt,n)=>{const x=new Date(dt);x.setDate(x.getDate()+n);return x};
const K=dt=>(dt.getMonth()+1)+"-"+dt.getDate();
const iso=dt=>dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0");
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return D(y,mo,da)}
function nthDowOnOrAfter(dt,dow){const x=new Date(dt);while(x.getDay()!==dow)x.setDate(x.getDate()+1);return x}

/* ---- Sanctoral: General Roman Calendar 1962 (+ US proper). [m,d,name,class,color,comms[],flags]
   class: 1|2|3 ; "c" = commemoration only. flags: a=apostle/evangelist, b=BVM, d=doctor, L=feast of the Lord, j=St Joseph, us=US proper, v=vigil */
const S=[
[1,11,"St Hyginus, Pope & Martyr","c","red"],
[1,14,"St Hilary, Bishop, Confessor & Doctor",3,"white",["St Felix, Priest & Martyr"],"d"],
[1,15,"St Paul the First Hermit, Confessor",3,"white",["St Maurus, Abbot"]],
[1,16,"St Marcellus I, Pope & Martyr",3,"red"],
[1,17,"St Anthony, Abbot",3,"white"],
[1,18,"St Prisca, Virgin & Martyr","c","red"],
[1,19,"Sts Marius, Martha, Audifax & Abachum, Martyrs","c","red",["St Canute, King & Martyr"]],
[1,20,"Sts Fabian, Pope, & Sebastian, Martyrs",3,"red"],
[1,21,"St Agnes, Virgin & Martyr",3,"red"],
[1,22,"Sts Vincent & Anastasius, Martyrs",3,"red"],
[1,23,"St Raymond of Peñafort, Confessor",3,"white",["St Emerentiana, Virgin & Martyr"]],
[1,24,"St Timothy, Bishop & Martyr",3,"red"],
[1,25,"Conversion of St Paul, Apostle",3,"white",["St Peter, Apostle"],"a"],
[1,26,"St Polycarp, Bishop & Martyr",3,"red"],
[1,27,"St John Chrysostom, Bishop, Confessor & Doctor",3,"white",[],"d"],
[1,28,"St Peter Nolasco, Confessor",3,"white",["St Agnes (second feast)"]],
[1,29,"St Francis de Sales, Bishop, Confessor & Doctor",3,"white",[],"d"],
[1,30,"St Martina, Virgin & Martyr",3,"red"],
[1,31,"St John Bosco, Confessor",3,"white"],
[2,1,"St Ignatius of Antioch, Bishop & Martyr",3,"red"],
[2,2,"Purification of the Blessed Virgin Mary",2,"white",[],"b L"],
[2,3,"St Blaise, Bishop & Martyr","c","red"],
[2,4,"St Andrew Corsini, Bishop & Confessor",3,"white"],
[2,5,"St Agatha, Virgin & Martyr",3,"red"],
[2,6,"St Titus, Bishop & Confessor",3,"white",["St Dorothy, Virgin & Martyr"]],
[2,7,"St Romuald, Abbot",3,"white"],
[2,8,"St John of Matha, Confessor",3,"white"],
[2,9,"St Cyril of Alexandria, Bishop, Confessor & Doctor",3,"white",["St Apollonia, Virgin & Martyr"],"d"],
[2,10,"St Scholastica, Virgin",3,"white"],
[2,11,"Apparition of the Immaculate Virgin Mary at Lourdes",3,"white",[],"b"],
[2,12,"Seven Holy Founders of the Servites, Confessors",3,"white"],
[2,14,"St Valentine, Priest & Martyr","c","red"],
[2,15,"Sts Faustinus & Jovita, Martyrs","c","red"],
[2,18,"St Simeon, Bishop & Martyr","c","red"],
[2,22,"Chair of St Peter, Apostle",2,"white",["St Paul, Apostle"],"a"],
[2,23,"St Peter Damian, Bishop, Confessor & Doctor",3,"white",[],"d"],
[2,24,"St Matthias, Apostle",2,"red",[],"a leap"],
[2,27,"St Gabriel of Our Lady of Sorrows, Confessor",3,"white",[],"leap"],
[3,4,"St Casimir, Confessor",3,"white",["St Lucius I, Pope & Martyr"]],
[3,6,"Sts Perpetua & Felicitas, Martyrs",3,"red"],
[3,7,"St Thomas Aquinas, Confessor & Doctor",3,"white",[],"d"],
[3,8,"St John of God, Confessor",3,"white"],
[3,9,"St Frances of Rome, Widow",3,"white"],
[3,10,"Forty Holy Martyrs",3,"red"],
[3,12,"St Gregory the Great, Pope, Confessor & Doctor",3,"white",[],"d"],
[3,17,"St Patrick, Bishop & Confessor",3,"white"],
[3,18,"St Cyril of Jerusalem, Bishop, Confessor & Doctor",3,"white",[],"d"],
[3,19,"St Joseph, Spouse of the Blessed Virgin Mary",1,"white",[],"j hdo"],
[3,21,"St Benedict, Abbot",3,"white"],
[3,24,"St Gabriel the Archangel",3,"white"],
[3,25,"Annunciation of the Blessed Virgin Mary",1,"white",[],"b"],
[3,27,"St John Damascene, Confessor & Doctor",3,"white",[],"d"],
[3,28,"St John Capistran, Confessor",3,"white"],
[4,2,"St Francis of Paola, Confessor",3,"white"],
[4,4,"St Isidore, Bishop, Confessor & Doctor",3,"white",[],"d"],
[4,5,"St Vincent Ferrer, Confessor",3,"white"],
[4,11,"St Leo I, Pope, Confessor & Doctor",3,"white",[],"d"],
[4,13,"St Hermenegild, Martyr",3,"red"],
[4,14,"St Justin, Martyr",3,"red",["Sts Tiburtius, Valerian & Maximus, Martyrs"]],
[4,17,"St Anicetus, Pope & Martyr","c","red"],
[4,21,"St Anselm, Bishop, Confessor & Doctor",3,"white",[],"d"],
[4,22,"Sts Soter & Caius, Popes & Martyrs",3,"red"],
[4,23,"St George, Martyr","c","red"],
[4,24,"St Fidelis of Sigmaringen, Martyr",3,"red"],
[4,25,"St Mark, Evangelist",2,"red",[],"a"],
[4,26,"Sts Cletus & Marcellinus, Popes & Martyrs",3,"red"],
[4,27,"St Peter Canisius, Confessor & Doctor",3,"white",[],"d"],
[4,28,"St Paul of the Cross, Confessor",3,"white"],
[4,29,"St Peter of Verona, Martyr",3,"red"],
[4,30,"St Catherine of Siena, Virgin",3,"white"],
[5,1,"St Joseph the Worker, Spouse of the BVM, Confessor",1,"white",[],"j"],
[5,2,"St Athanasius, Bishop, Confessor & Doctor",3,"white",[],"d"],
[5,3,"Sts Alexander I, Eventius, Theodulus & Juvenal, Martyrs","c","red"],
[5,4,"St Monica, Widow",3,"white"],
[5,5,"St Pius V, Pope & Confessor",3,"white"],
[5,7,"St Stanislaus, Bishop & Martyr",3,"red"],
[5,9,"St Gregory Nazianzen, Bishop, Confessor & Doctor",3,"white",[],"d"],
[5,10,"St Antoninus, Bishop & Confessor",3,"white",["Sts Gordian & Epimachus, Martyrs"]],
[5,11,"Sts Philip & James, Apostles",2,"red",[],"a"],
[5,12,"Sts Nereus, Achilleus, Domitilla & Pancras, Martyrs",3,"red"],
[5,13,"St Robert Bellarmine, Bishop, Confessor & Doctor",3,"white",[],"d"],
[5,14,"St Boniface, Martyr",3,"red"],
[5,15,"St John Baptist de la Salle, Confessor",3,"white"],
[5,16,"St Ubald, Bishop & Confessor",3,"white"],
[5,17,"St Paschal Baylon, Confessor",3,"white"],
[5,18,"St Venantius, Martyr",3,"red"],
[5,19,"St Peter Celestine, Pope & Confessor",3,"white",["St Pudentiana, Virgin"]],
[5,20,"St Bernardine of Siena, Confessor",3,"white"],
[5,25,"St Gregory VII, Pope & Confessor",3,"white",["St Urban I, Pope & Martyr"]],
[5,26,"St Philip Neri, Confessor",3,"white",["St Eleutherius, Pope & Martyr"]],
[5,27,"St Bede the Venerable, Confessor & Doctor",3,"white",["St John I, Pope & Martyr"],"d"],
[5,28,"St Augustine of Canterbury, Bishop & Confessor",3,"white"],
[5,29,"St Mary Magdalen de' Pazzi, Virgin",3,"white"],
[5,30,"St Felix I, Pope & Martyr","c","red"],
[5,31,"Queenship of the Blessed Virgin Mary",2,"white",["St Petronilla, Virgin"],"b"],
[6,1,"St Angela Merici, Virgin",3,"white"],
[6,2,"Sts Marcellinus, Peter & Erasmus, Martyrs","c","red"],
[6,4,"St Francis Caracciolo, Confessor",3,"white"],
[6,5,"St Boniface, Bishop & Martyr",3,"red"],
[6,6,"St Norbert, Bishop & Confessor",3,"white"],
[6,9,"Sts Primus & Felician, Martyrs","c","red"],
[6,10,"St Margaret, Queen of Scotland, Widow",3,"white"],
[6,11,"St Barnabas, Apostle",3,"red",[],"a"],
[6,12,"St John of San Facundo, Confessor",3,"white",["Sts Basilides, Cyrinus, Nabor & Nazarius, Martyrs"]],
[6,13,"St Anthony of Padua, Confessor & Doctor",3,"white",[],"d"],
[6,14,"St Basil the Great, Bishop, Confessor & Doctor",3,"white",[],"d"],
[6,15,"Sts Vitus, Modestus & Crescentia, Martyrs","c","red"],
[6,17,"St Gregory Barbarigo, Bishop & Confessor",3,"white"],
[6,18,"St Ephrem the Syrian, Deacon, Confessor & Doctor",3,"white",["Sts Mark & Marcellian, Martyrs"],"d"],
[6,19,"St Juliana Falconieri, Virgin",3,"white",["Sts Gervase & Protase, Martyrs"]],
[6,20,"St Silverius, Pope & Martyr","c","red"],
[6,21,"St Aloysius Gonzaga, Confessor",3,"white"],
[6,22,"St Paulinus, Bishop & Confessor",3,"white"],
[6,23,"Vigil of St John the Baptist",2,"violet",[],"v"],
[6,24,"Nativity of St John the Baptist",1,"white"],
[6,25,"St William, Abbot",3,"white"],
[6,26,"Sts John & Paul, Martyrs",3,"red"],
[6,28,"Vigil of Sts Peter & Paul, Apostles",2,"violet",[],"v"],
[6,29,"Sts Peter & Paul, Apostles",1,"red",[],"a hdo"],
[6,30,"Commemoration of St Paul, Apostle",3,"red",["St Peter, Apostle"],"a"],
[7,1,"Most Precious Blood of Our Lord Jesus Christ",1,"red",[],"L"],
[7,2,"Visitation of the Blessed Virgin Mary",2,"white",["Sts Processus & Martinian, Martyrs"],"b"],
[7,3,"St Irenaeus, Bishop & Martyr",3,"red"],
[7,5,"St Anthony Mary Zaccaria, Confessor",3,"white"],
[7,7,"Sts Cyril & Methodius, Bishops & Confessors",3,"white"],
[7,8,"St Elizabeth, Queen of Portugal, Widow",3,"white"],
[7,10,"Seven Holy Brothers, Martyrs, & Sts Rufina & Secunda, Virgins & Martyrs",3,"red"],
[7,11,"St Pius I, Pope & Martyr","c","red"],
[7,12,"St John Gualbert, Abbot",3,"white",["Sts Nabor & Felix, Martyrs"]],
[7,14,"St Bonaventure, Bishop, Confessor & Doctor",3,"white",[],"d"],
[7,15,"St Henry, Emperor, Confessor",3,"white"],
[7,16,"Our Lady of Mount Carmel","c","white",[],"b"],
[7,17,"St Alexius, Confessor","c","white"],
[7,18,"St Camillus de Lellis, Confessor",3,"white",["Sts Symphorosa & her seven sons, Martyrs"]],
[7,19,"St Vincent de Paul, Confessor",3,"white"],
[7,20,"St Jerome Emiliani, Confessor",3,"white",["St Margaret, Virgin & Martyr"]],
[7,21,"St Lawrence of Brindisi, Confessor & Doctor",3,"white",["St Praxedes, Virgin"],"d"],
[7,22,"St Mary Magdalen, Penitent",3,"white"],
[7,23,"St Apollinaris, Bishop & Martyr",3,"red",["St Liborius, Bishop & Confessor"]],
[7,24,"St Christina, Virgin & Martyr","c","red"],
[7,25,"St James, Apostle",2,"red",["St Christopher, Martyr"],"a"],
[7,26,"St Anne, Mother of the Blessed Virgin Mary",2,"white"],
[7,27,"St Pantaleon, Martyr","c","red"],
[7,28,"Sts Nazarius & Celsus, Martyrs, Victor I, Pope & Martyr, & Innocent I, Pope & Confessor",3,"red"],
[7,29,"St Martha, Virgin",3,"white",["Sts Felix, Simplicius, Faustinus & Beatrice, Martyrs"]],
[7,30,"Sts Abdon & Sennen, Martyrs","c","red"],
[7,31,"St Ignatius of Loyola, Confessor",3,"white"],
[8,1,"Holy Machabees, Martyrs","c","red"],
[8,2,"St Alphonsus Mary de Liguori, Bishop, Confessor & Doctor",3,"white",["St Stephen I, Pope & Martyr"],"d"],
[8,4,"St Dominic, Confessor",3,"white"],
[8,5,"Dedication of the Basilica of St Mary Major",3,"white",[],"b"],
[8,6,"Transfiguration of Our Lord Jesus Christ",2,"white",["Sts Sixtus II, Pope, Felicissimus & Agapitus, Martyrs"],"L"],
[8,7,"St Cajetan, Confessor",3,"white",["St Donatus, Bishop & Martyr"]],
[8,8,"St John Mary Vianney, Confessor",3,"white",["Sts Cyriacus, Largus & Smaragdus, Martyrs"]],
[8,9,"Vigil of St Lawrence",3,"violet",["St Romanus, Martyr"],"v"],
[8,10,"St Lawrence, Deacon & Martyr",2,"red"],
[8,11,"Sts Tiburtius & Susanna, Martyrs","c","red"],
[8,12,"St Clare, Virgin",3,"white"],
[8,13,"Sts Hippolytus & Cassian, Martyrs","c","red"],
[8,14,"Vigil of the Assumption",2,"violet",["St Eusebius, Confessor"],"v"],
[8,15,"Assumption of the Blessed Virgin Mary",1,"white",[],"b hdo"],
[8,16,"St Joachim, Father of the Blessed Virgin Mary",2,"white"],
[8,17,"St Hyacinth, Confessor",3,"white"],
[8,18,"St Agapitus, Martyr","c","red"],
[8,19,"St John Eudes, Confessor",3,"white"],
[8,20,"St Bernard, Abbot & Doctor",3,"white",[],"d"],
[8,21,"St Jane Frances Frémiot de Chantal, Widow",3,"white"],
[8,22,"Immaculate Heart of the Blessed Virgin Mary",2,"white",["Sts Timothy, Hippolytus & Symphorian, Martyrs"],"b"],
[8,23,"St Philip Benizi, Confessor",3,"white"],
[8,24,"St Bartholomew, Apostle",2,"red",[],"a"],
[8,25,"St Louis, King & Confessor",3,"white"],
[8,26,"St Zephyrinus, Pope & Martyr","c","red"],
[8,27,"St Joseph Calasanctius, Confessor",3,"white"],
[8,28,"St Augustine, Bishop, Confessor & Doctor",3,"white",["St Hermes, Martyr"],"d"],
[8,29,"Beheading of St John the Baptist",3,"red",["St Sabina, Martyr"]],
[8,30,"St Rose of Lima, Virgin",3,"white",["Sts Felix & Adauctus, Martyrs"]],
[8,31,"St Raymond Nonnatus, Confessor",3,"white"],
[9,1,"St Giles, Abbot","c","white",["Twelve Holy Brothers, Martyrs"]],
[9,2,"St Stephen, King & Confessor",3,"white"],
[9,3,"St Pius X, Pope & Confessor",3,"white"],
[9,5,"St Lawrence Justinian, Bishop & Confessor",3,"white"],
[9,8,"Nativity of the Blessed Virgin Mary",2,"white",["St Adrian, Martyr"],"b"],
[9,9,"St Gorgonius, Martyr","c","red"],
[9,10,"St Nicholas of Tolentino, Confessor",3,"white"],
[9,11,"Sts Protus & Hyacinth, Martyrs","c","red"],
[9,12,"Most Holy Name of Mary",3,"white",[],"b"],
[9,14,"Exaltation of the Holy Cross",2,"red",[],"L"],
[9,15,"Seven Sorrows of the Blessed Virgin Mary",2,"white",["St Nicomedes, Martyr"],"b"],
[9,16,"Sts Cornelius, Pope, & Cyprian, Bishop, Martyrs",3,"red",["Sts Euphemia, Lucy & Geminian, Martyrs"]],
[9,17,"Impression of the Stigmata of St Francis, Confessor",3,"white"],
[9,18,"St Joseph of Cupertino, Confessor",3,"white"],
[9,19,"St Januarius, Bishop, & Companions, Martyrs",3,"red"],
[9,20,"St Eustace & Companions, Martyrs","c","red"],
[9,21,"St Matthew, Apostle & Evangelist",2,"red",[],"a"],
[9,22,"St Thomas of Villanova, Bishop & Confessor",3,"white",["Sts Maurice & Companions, Martyrs"]],
[9,23,"St Linus, Pope & Martyr",3,"red",["St Thecla, Virgin & Martyr"]],
[9,24,"Our Lady of Ransom","c","white",[],"b"],
[9,26,"Sts Isaac Jogues, John de Brébeuf & Companions, Martyrs (North American Martyrs)",3,"red",["Sts Cyprian & Justina, Martyrs"],"us"],
[9,26,"Sts Cyprian & Justina, Martyrs","c","red",[],"nous"],
[9,27,"Sts Cosmas & Damian, Martyrs",3,"red"],
[9,28,"St Wenceslaus, Duke & Martyr",3,"red"],
[9,29,"Dedication of St Michael the Archangel",1,"white"],
[9,30,"St Jerome, Priest, Confessor & Doctor",3,"white",[],"d"],
[10,1,"St Remigius, Bishop & Confessor","c","white"],
[10,2,"Holy Guardian Angels",3,"white"],
[10,3,"St Teresa of the Child Jesus, Virgin",3,"white"],
[10,4,"St Francis of Assisi, Confessor",3,"white"],
[10,5,"St Placid & Companions, Martyrs","c","red"],
[10,6,"St Bruno, Confessor",3,"white"],
[10,7,"Our Lady of the Rosary",2,"white",["St Mark, Pope & Confessor"],"b"],
[10,8,"St Bridget, Widow",3,"white",["Sts Sergius, Bacchus, Marcellus & Apuleius, Martyrs"]],
[10,9,"St John Leonardi, Confessor",3,"white",["Sts Denis, Bishop, Rusticus & Eleutherius, Martyrs"]],
[10,10,"St Francis Borgia, Confessor",3,"white"],
[10,11,"Maternity of the Blessed Virgin Mary",2,"white",[],"b"],
[10,13,"St Edward, King & Confessor",3,"white"],
[10,14,"St Callistus I, Pope & Martyr",3,"red"],
[10,15,"St Teresa of Jesus (of Ávila), Virgin",3,"white"],
[10,16,"St Hedwig, Widow",3,"white"],
[10,17,"St Margaret Mary Alacoque, Virgin",3,"white"],
[10,18,"St Luke, Evangelist",2,"red",[],"a"],
[10,19,"St Peter of Alcántara, Confessor",3,"white"],
[10,20,"St John Cantius, Confessor",3,"white"],
[10,21,"St Hilarion, Abbot","c","white",["Sts Ursula & Companions, Virgins & Martyrs"]],
[10,23,"St Anthony Mary Claret, Bishop & Confessor",3,"white"],
[10,24,"St Raphael the Archangel",3,"white"],
[10,25,"Sts Chrysanthus & Daria, Martyrs","c","red"],
[10,26,"St Evaristus, Pope & Martyr","c","red"],
[10,28,"Sts Simon & Jude, Apostles",2,"red",[],"a"],
[11,1,"All Saints",1,"white",[],"hdo"],
[11,2,"Commemoration of All the Faithful Departed (All Souls)",1,"black",[],"souls"],
[11,4,"St Charles Borromeo, Bishop & Confessor",3,"white",["Sts Vitalis & Agricola, Martyrs"]],
[11,8,"Four Crowned Martyrs","c","red"],
[11,9,"Dedication of the Archbasilica of the Most Holy Saviour (Lateran)",2,"white",["St Theodore, Martyr"]],
[11,10,"St Andrew Avellino, Confessor",3,"white",["Sts Tryphon, Respicius & Nympha, Martyrs"]],
[11,11,"St Martin, Bishop & Confessor",3,"white",["St Mennas, Martyr"]],
[11,12,"St Martin I, Pope & Martyr",3,"red"],
[11,13,"St Frances Xavier Cabrini, Virgin",3,"white",["St Didacus, Confessor"],"us"],
[11,13,"St Didacus, Confessor",3,"white",[],"nous"],
[11,14,"St Josaphat, Bishop & Martyr",3,"red"],
[11,15,"St Albert the Great, Bishop, Confessor & Doctor",3,"white",[],"d"],
[11,16,"St Gertrude, Virgin",3,"white"],
[11,17,"St Gregory Thaumaturgus, Bishop & Confessor",3,"white"],
[11,18,"Dedication of the Basilicas of Sts Peter & Paul",3,"white"],
[11,19,"St Elizabeth of Hungary, Widow",3,"white",["St Pontianus, Pope & Martyr"]],
[11,20,"St Felix of Valois, Confessor",3,"white"],
[11,21,"Presentation of the Blessed Virgin Mary",3,"white",[],"b"],
[11,22,"St Cecilia, Virgin & Martyr",3,"red"],
[11,23,"St Clement I, Pope & Martyr",3,"red",["St Felicitas, Martyr"]],
[11,24,"St John of the Cross, Confessor & Doctor",3,"white",["St Chrysogonus, Martyr"],"d"],
[11,25,"St Catherine, Virgin & Martyr",3,"red"],
[11,26,"St Sylvester, Abbot",3,"white",["St Peter of Alexandria, Bishop & Martyr"]],
[11,29,"St Saturninus, Martyr","c","red"],
[11,30,"St Andrew, Apostle",2,"red",[],"a"],
[12,2,"St Bibiana, Virgin & Martyr",3,"red"],
[12,3,"St Francis Xavier, Confessor",3,"white"],
[12,4,"St Peter Chrysologus, Bishop, Confessor & Doctor",3,"white",["St Barbara, Virgin & Martyr"],"d"],
[12,5,"St Sabbas, Abbot","c","white"],
[12,6,"St Nicholas, Bishop & Confessor",3,"white"],
[12,7,"St Ambrose, Bishop, Confessor & Doctor",3,"white",[],"d"],
[12,8,"Immaculate Conception of the Blessed Virgin Mary (Patroness of the USA)",1,"white",[],"b hdo"],
[12,10,"St Melchiades, Pope & Martyr","c","red"],
[12,11,"St Damasus I, Pope & Confessor",3,"white"],
[12,12,"Our Lady of Guadalupe",3,"white",[],"b us"],
[12,13,"St Lucy, Virgin & Martyr",3,"red"],
[12,16,"St Eusebius, Bishop & Martyr","c","red"],
[12,21,"St Thomas, Apostle",2,"red",[],"a"],
[12,26,"St Stephen, Protomartyr",2,"red"],
[12,27,"St John, Apostle & Evangelist",2,"white",[],"a"],
[12,28,"Holy Innocents, Martyrs",2,"red"],
[12,29,"St Thomas of Canterbury, Bishop & Martyr","c","red"],
[12,31,"St Sylvester I, Pope & Confessor","c","white"]
];

/* ---- Indulgences tied to dates (Enchiridion Indulgentiarum, 4th ed. 1999; numbers = grants/concessions) */
const PLEN_COND="Usual conditions: sacramental confession (within ~20 days), Holy Communion, prayer for the Pope's intentions, and detachment from all sin, even venial. One plenary per day.";
const INDUL={
 "jan1":[["plenary","Veni Creator sung or recited publicly on 1 January.","Grant 26 §1 1°","Veni Creator (1 Jan)"]],
 "jan25":[["plenary","Take part in some of the Week of Prayer for Christian Unity (18–25 Jan) and attend its closing.","Grant 11 §1","Christian Unity week closing"]],
 "lentfri":[["plenary","After Communion, recite En ego, O bone et dulcissime Iesu before an image of Christ crucified.","Grant 8 §1 2° (partial on other days)","En ego after Communion"]],
 "holythu":[["plenary","Tantum ergo sung or recited at the solemn reposition of the Blessed Sacrament.","Grant 7 §1 1°","Tantum ergo at reposition"]],
 "goodfri":[["plenary","Adore the Cross in the solemn liturgical action.","Grant 13 §1","Adoration of the Cross"]],
 "vigil":[["plenary","Renew baptismal promises in the Easter Vigil (any approved formula).","Grant 28 §1","Renew baptismal promises"]],
 "lowsun":[["plenary","Divine Mercy devotions in any church or oratory (Pater, Credo, invocation to the merciful Jesus).","Apostolic Penitentiary, 29 Jun 2002","Divine Mercy devotions"]],
 "pent":[["plenary","Veni Creator sung or recited publicly on Pentecost.","Grant 26 §1 1°","Veni Creator (Pentecost)"]],
 "corpus":[["plenary","Take part devoutly in the Eucharistic procession.","Grant 7 §1 3°","Corpus Christi procession"]],
 "sacredheart":[["plenary","Act of Reparation (Iesu dulcissime) recited publicly.","Grant 3","Act of Reparation"]],
 "jun29":[["plenary","Devoutly use an object of piety blessed by the Pope or a bishop, adding an approved profession of faith.","Grant 14 §1","Blessed object + profession of faith"]],
 "aug2":[["plenary","Portiuncula: visit the parish church (or a Franciscan church); Pater & Credo.","Grant 33 §1 2°","Portiuncula visit"]],
 "nov1_8":[["plenary","Visit a cemetery and pray, even only mentally, for the dead (1–8 Nov). Applicable only to the souls in Purgatory.","Grant 29 §1 1°","Cemetery visit for the dead"]],
 "nov2":[["plenary","Visit a church or oratory; Pater & Credo. Applicable only to the souls in Purgatory.","Grant 29 §1 2°","Church visit for the dead"]],
 "ctk":[["plenary","Act of Dedication of the Human Race to Christ the King (Iesu dulcissime Redemptor) recited publicly.","Grant 2","Act of Dedication to Christ the King"]],
 "dec31":[["plenary","Te Deum sung or recited publicly in thanksgiving.","Grant 26 §1 2°","Te Deum (31 Dec)"]]
};
const DAILY_PLEN=[
 ["Adoration of the Blessed Sacrament, at least 30 minutes.","Grant 7 §1 1°"],
 ["Reading or listening to Sacred Scripture, at least 30 minutes.","Grant 30 §1"],
 ["Rosary (five decades, continuous, vocal, with meditation) in a church, in the family, a religious community, or a pious association.","Grant 17 §1 1°"],
 ["Way of the Cross before legitimately erected stations, moving from one to the next.","Grant 13 §2"],
 ["Spiritual exercises (retreat) of at least three full days.","Grant 10 §1"]
];
const DAILY_PART=[
 "Raise the mind to God with a pious invocation while doing one's duties (General grant I).",
 "Works of mercy or charity for others in need (General grant II).",
 "Voluntary self-denial of something licit and pleasing (General grant III).",
 "Open witness of faith before others (General grant IV).",
 "Angelus / Regina Caeli; Anima Christi; Memorare; Salve Regina; Magnificat; Acts of Faith, Hope, Charity, Contrition; approved litanies; mental prayer; visit to the Blessed Sacrament; spiritual communion; use of a blessed object; examination of conscience with act of contrition."
];

/* ---- Fasting (Code of Canon Law 1917, cc. 1250–1254) */
const FASTLAW={
 fastabs:"Fast and complete abstinence",
 fast:"Fast only (meat permitted at the principal meal)",
 abs:"Abstinence from meat (no fast)"
};

function buildYear(y){
  const E=easter(y);
  const leap=(y%4===0&&y%100!==0)||y%400===0;
  const T={}; // temporal items by key -> array
  const push=(dt,o)=>{(T[K(dt)]=T[K(dt)]||[]).push(o)};
  const sun=(name,cls,color,extra)=>Object.assign({kind:"sunday",cls,name,color,priv:cls===1},extra||{});
  // Christmas-Epiphany block
  push(D(y,1,1),{kind:"feast",name:"Octave of the Nativity (Circumcision of Our Lord)",cls:1,color:"white",priv:true,oct:"Christmas",pref:"Nativity",hdo:true,ind:"jan1"});
  for(let d=2;d<=5;d++)push(D(y,1,d),{kind:"feria",cls:4,color:"white",season:"Christmastide",mass:"Mass of the Octave of the Nativity (1 Jan); Puer natus"});
  // Holy Name: Sunday 2–5 Jan, else 2 Jan
  let hn=null;for(let d=2;d<=5;d++){if(D(y,1,d).getDay()===0){hn=D(y,1,d);break}} if(!hn)hn=D(y,1,2);
  push(hn,{kind:"feast",name:"Most Holy Name of Jesus",cls:2,color:"white",lord:true,pref:"Nativity"});
  push(D(y,1,6),{kind:"feast",name:"Epiphany of Our Lord",cls:1,color:"white",priv:true,pref:"Epiphany",hdo:true});
  for(let d=7;d<=12;d++)push(D(y,1,d),{kind:"feria",cls:4,color:"white",season:"Christmastide",mass:"Mass of the Epiphany",pref:"Epiphany"});
  const hf=nthDowOnOrAfter(D(y,1,7),0); // Sunday after Epiphany
  push(hf,{kind:"feast",name:"Holy Family (Sunday I after Epiphany)",cls:2,color:"white",lord:true,isSun:true,pref:"Epiphany"});
  if(hf.getDate()!==13)push(D(y,1,13),{kind:"feast",name:"Commemoration of the Baptism of Our Lord",cls:2,color:"white",lord:true,pref:"Epiphany"});
  // Septuagesima
  const sept=add(E,-63),sexa=add(E,-56),quin=add(E,-49),ash=add(E,-46);
  // Sundays after Epiphany (green) between Jan 14 and Septuagesima
  let n=2;for(let s=add(hf,7);s<sept;s=add(s,7)){push(s,sun("Sunday "+ROMAN[n]+" after Epiphany",2,"green",{pref:"Trinity",num:n}));n++}
  const unusedEp=[];for(let k=n;k<=6;k++)unusedEp.push(k);
  push(sept,sun("Septuagesima Sunday",2,"violet",{pref:"Trinity"}));
  push(sexa,sun("Sexagesima Sunday",2,"violet",{pref:"Trinity"}));
  push(quin,sun("Quinquagesima Sunday",2,"violet",{pref:"Trinity"}));
  // ferias Epiphany-tide & Septuagesima
  // (handled by default feria generator below)
  // Lent
  push(ash,{kind:"feria",name:"Ash Wednesday",cls:1,color:"violet",priv:true,season:"Lent",pref:"Lent",fast:"fastabs"});
  const lentNames=["Sunday I of Lent","Sunday II of Lent","Sunday III of Lent","Sunday IV of Lent (Laetare)","Passion Sunday","Palm Sunday (II Passion Sunday)"];
  for(let i=0;i<6;i++){const s=add(E,-42+7*i);push(s,sun(lentNames[i],1,i===3?"rose":"violet",{pref:i<4?"Lent":"Holy Cross",season:i<4?"Lent":"Passiontide"}))}
  // Lent Ember (Wed/Fri/Sat after Lent I)
  [3,5,6].forEach(k=>{const dt=add(E,-42+k);push(dt,{kind:"ember",name:"Ember "+DOW[dt.getDay()]+" of Lent",cls:2,color:"violet",season:"Lent",pref:"Lent",fast:"fastabs"})});
  // Holy Week
  push(add(E,-6),{kind:"feria",name:"Monday in Holy Week",cls:1,color:"violet",priv:true,pref:"Holy Cross",season:"Passiontide"});
  push(add(E,-5),{kind:"feria",name:"Tuesday in Holy Week",cls:1,color:"violet",priv:true,pref:"Holy Cross",season:"Passiontide"});
  push(add(E,-4),{kind:"feria",name:"Wednesday in Holy Week",cls:1,color:"violet",priv:true,pref:"Holy Cross",season:"Passiontide"});
  push(add(E,-3),{kind:"feria",name:"Maundy Thursday (In Cena Domini)",cls:1,color:"white",priv:true,nocomm:true,pref:"Holy Cross",season:"Passiontide",ind:"holythu",mass:"Evening Mass of the Lord's Supper; Gloria (bells), no Credo; Tantum ergo at reposition"});
  push(add(E,-2),{kind:"feria",name:"Good Friday (In Passione et Morte Domini)",cls:1,color:"black",priv:true,nocomm:true,pref:"—",season:"Passiontide",ind:"goodfri",mass:"Solemn Afternoon Liturgy: Passion according to St John, Solemn Prayers, Adoration of the Cross, Communion. No Mass."});
  push(add(E,-1),{kind:"feria",name:"Holy Saturday (Sabbato Sancto)",cls:1,color:"violet",priv:true,nocomm:true,pref:"Easter",season:"Passiontide",ind:"vigil",mass:"Day: no Mass. Night: Easter Vigil (white) — new fire, Exsultet, 4 prophecies, baptismal promises, Mass of the Vigil."});
  // Easter octave
  const eastNames=["Easter Sunday","Easter Monday","Easter Tuesday","Easter Wednesday","Easter Thursday","Easter Friday","Easter Saturday (in albis)"];
  for(let i=0;i<7;i++)push(add(E,i),{kind:i?"octave":"sunday",name:eastNames[i],cls:1,color:"white",priv:true,nocomm:true,oct:"Easter",pref:"Easter",season:"Paschaltide"});
  push(add(E,7),sun("Low Sunday (Dominica in albis)",1,"white",{pref:"Easter",season:"Paschaltide",ind:"lowsun"}));
  for(let i=2;i<=5;i++)push(add(E,7*i),sun("Sunday "+ROMAN[i]+" after Easter",2,"white",{pref:"Easter",season:"Paschaltide"}));
  // Rogations
  push(D(y,4,25),{kind:"rogation",name:"Major Litanies (Rogation)",cls:0,color:"violet",marker:true,note:"Procession and Mass of Rogations (violet) where held; otherwise commemorated. If 25 Apr falls in the Easter octave the Litanies move to the Tuesday after Low Sunday."});
  const asc=add(E,39);
  [36,37,38].forEach((k,i)=>push(add(E,k),{kind:"rogation",name:"Rogation "+["Monday","Tuesday","Wednesday"][i]+" (Minor Litanies)",cls:0,color:"violet",marker:true,note:"Procession with the Litany of the Saints and Mass of Rogations (violet) where held; otherwise commemoration."}));
  push(add(E,38),{kind:"vigil",name:"Vigil of the Ascension",cls:2,color:"white",pref:"Easter",season:"Paschaltide",gloria:true});
  push(asc,{kind:"feast",name:"Ascension of Our Lord",cls:1,color:"white",priv:true,pref:"Ascension",season:"Paschaltide",hdo:true});
  push(add(E,42),sun("Sunday after the Ascension",2,"white",{pref:"Ascension",season:"Paschaltide"}));
  // Pentecost
  push(add(E,48),{kind:"vigil",name:"Vigil of Pentecost",cls:1,color:"red",priv:true,nocomm:true,pref:"Pentecost",season:"Paschaltide",fast:"fastabs"});
  const pentNames=["Pentecost Sunday","Pentecost Monday","Pentecost Tuesday","Ember Wednesday of Pentecost","Pentecost Thursday","Ember Friday of Pentecost","Ember Saturday of Pentecost"];
  for(let i=0;i<7;i++)push(add(E,49+i),{kind:i===0?"sunday":([3,5,6].includes(i)?"ember":"octave"),name:pentNames[i],cls:1,color:"red",priv:true,nocomm:true,oct:"Pentecost",pref:"Pentecost",season:"Paschaltide",fast:[3,5,6].includes(i)?"fastabs":null,ind:i===0?"pent":null});
  // Time after Pentecost
  push(add(E,56),sun("Trinity Sunday (Sunday I after Pentecost)",1,"white",{pref:"Trinity",num:1}));
  push(add(E,60),{kind:"feast",name:"Corpus Christi",cls:1,color:"white",priv:true,pref:"Nativity",hdo:true,ind:"corpus"});
  push(add(E,68),{kind:"feast",name:"Most Sacred Heart of Jesus",cls:1,color:"white",priv:true,pref:"Sacred Heart",ind:"sacredheart"});
  const adv1=add(nthDowOnOrAfter(D(y,11,27),0),0); // Sunday nearest Nov 30 = Sunday on/after Nov 27
  // Sundays after Pentecost
  const pentSundays=[];for(let s=add(E,63);s<adv1;s=add(s,7))pentSundays.push(s);
  const total=pentSundays.length+1; // incl Trinity
  pentSundays.forEach((s,i)=>{
    const num=i+2;let name,label;
    if(s.getTime()===pentSundays[pentSundays.length-1].getTime()){name="Last Sunday after Pentecost (XXIV)";}
    else if(num>23){const extra=total-24;const ep=6-extra+(num-23);name="Sunday "+ROMAN[ep]+" after Epiphany (resumed; Sunday "+ROMAN[num]+" after Pentecost)";}
    else name="Sunday "+ROMAN[num]+" after Pentecost";
    push(s,sun(name,2,"green",{pref:"Trinity",num}));
  });
  // Sept Ember: Wed/Fri/Sat after third Sunday of September
  const s3=add(nthDowOnOrAfter(D(y,9,1),0),14);
  [3,5,6].forEach(k=>{const dt=add(s3,k);push(dt,{kind:"ember",name:"Ember "+DOW[dt.getDay()]+" of September",cls:2,color:"violet",pref:"Common",fast:"fastabs"})});
  // Christ the King: last Sunday of October
  let ctk=D(y,10,31);while(ctk.getDay()!==0)ctk=add(ctk,-1);
  push(ctk,{kind:"feast",name:"Our Lord Jesus Christ the King",cls:1,color:"white",priv:true,pref:"Christ the King",ind:"ctk",isSun:true});
  // Advent
  const advNames=["Sunday I of Advent","Sunday II of Advent","Sunday III of Advent (Gaudete)","Sunday IV of Advent"];
  for(let i=0;i<4;i++)push(add(adv1,7*i),sun(advNames[i],1,i===2?"rose":"violet",{pref:"Trinity",season:"Advent"}));
  [3,5,6].forEach(k=>{const dt=add(adv1,14+k);push(dt,{kind:"ember",name:"Ember "+DOW[dt.getDay()]+" of Advent",cls:2,color:"violet",season:"Advent",pref:"Trinity",fast:"fastabs"})});
  push(D(y,12,24),{kind:"vigil",name:"Vigil of the Nativity",cls:1,color:"violet",priv:true,season:"Advent",pref:"Trinity",fast:"fastabs",mass:"Mass of the Vigil (violet, no Gloria). Midnight: First Mass of Christmas."});
  push(D(y,12,25),{kind:"feast",name:"Nativity of Our Lord Jesus Christ",cls:1,color:"white",priv:true,pref:"Nativity",hdo:true,mass:"Three Masses: Midnight (Dominus dixit), Dawn (Lux fulgebit), Day (Puer natus)."});
  [29,30,31].forEach(d=>push(D(y,12,d),{kind:"octave",name:"Day within the Octave of the Nativity",cls:2,color:"white",oct:"Christmas",pref:"Nativity",mass:"Mass Puer natus of Christmas Day"}));
  let sio=null;for(let d=26;d<=31;d++)if(D(y,12,d).getDay()===0){sio=D(y,12,d);break}
  if(sio)push(sio,sun("Sunday within the Octave of the Nativity",2,"white",{pref:"Nativity",oct:"Christmas"}));
  return {E,ash,sept,adv1,asc,ctk,leap,T,hf,hn,s3,unusedEp,pent:add(E,49),trin:add(E,56),corpus:add(E,60),sacred:add(E,68),lowsun:add(E,7)};
}

function seasonOf(dt,Y){
  const t=dt.getTime();
  const y=dt.getFullYear();
  if(t>=Y.adv1.getTime()&&t<D(y,12,25).getTime())return "Advent";
  if(t>=D(y,12,25).getTime()||t<=D(y,1,13).getTime())return "Christmastide";
  if(t<Y.sept.getTime())return "Time after Epiphany";
  if(t<Y.ash.getTime())return "Septuagesima";
  if(t<add(Y.E,-14).getTime())return "Lent";
  if(t<Y.E.getTime())return "Passiontide";
  if(t<=add(Y.E,55).getTime())return "Paschaltide";
  return "Time after Pentecost";
}
const SEASON_COLOR={Advent:"violet",Christmastide:"white","Time after Epiphany":"green",Septuagesima:"violet",Lent:"violet",Passiontide:"violet",Paschaltide:"white","Time after Pentecost":"green"};
const SEASON_PREF={Advent:"Common",Christmastide:"Nativity","Time after Epiphany":"Trinity (Sunday) / Common",Septuagesima:"Common",Lent:"Lent",Passiontide:"Holy Cross",Paschaltide:"Easter","Time after Pentecost":"Common"};

function lastSundayBefore(dt){const x=new Date(dt);while(x.getDay()!==0)x.setDate(x.getDate()-1);return x}

/* ---- core: compute one day */
function computeDay(dt,Y,opts){
  const y=dt.getFullYear(),m=dt.getMonth()+1,d=dt.getDate(),dow=dt.getDay();
  const season=seasonOf(dt,Y);
  const items=(Y.T[K(dt)]||[]).slice();
  const markers=items.filter(i=>i.marker);
  let temp=items.filter(i=>!i.marker).sort((a,b)=>a.cls-b.cls)[0];
  // default temporal
  if(!temp){
    if(dow===0)temp={kind:"sunday",name:"Sunday",cls:2,color:SEASON_COLOR[season]};
    else{
      let cls=4,name=null,mass=null;
      if(season==="Lent"||season==="Passiontide"){cls=3;name=DOW[dow]+" of "+(season==="Passiontide"?"Passion Week":"Lent");mass="Proper Mass of the feria (Lenten station)"}
      else if(season==="Advent"){cls=(m===12&&d>=17)?2:3;name=DOW[dow]+" of Advent";mass=(m===12&&d>=17)?"Mass of the preceding Sunday with the Advent 'O' antiphons; or Rorate (votive of BVM)":"Mass of the preceding Sunday"}
      else{mass=season==="Christmastide"?"Mass of Christmas Day (Puer natus)":"Mass of the preceding Sunday (or a votive / daily Mass for the dead)"}
      temp={kind:"feria",name:name||DOW[dow]+" (feria)",cls,color:SEASON_COLOR[season],season,mass};
    }
  }
  if(!temp.season)temp.season=season;
  if(!temp.name)temp.name=DOW[dow]+" (feria)";
  const otherSun=items.find(i=>i!==temp&&!i.marker&&i.kind==="sunday");
  // sanctoral
  let feasts=S.filter(s=>{
    let mm=s[0],dd=s[1];const fl=s[6]||"";
    if(fl.includes("leap")&&Y.leap)dd=dd+1;
    if(fl.includes("us")&&!fl.includes("nous")&&!opts.us)return false;
    if(fl.includes("nous")&&opts.us)return false;
    return mm===m&&dd===d;
  }).map(s=>({m:s[0],d:s[1],name:s[2],cls:s[3],color:s[4],comms:s[5]||[],flags:s[6]||""}));
  // transferred-in feasts
  (Y.transfers||[]).forEach(tr=>{if(K(tr.to)===K(dt))feasts.unshift(Object.assign({},tr.feast,{transferred:true,from:tr.from}))});
  let main=feasts.filter(f=>f.cls!=="c").sort((a,b)=>a.cls-b.cls)[0];
  const commOnly=feasts.filter(f=>f.cls==="c");
  let cel,comms=[],notes=[],massLine=null,choice=null,omitted=[];
  const isSunday=temp.kind==="sunday"||temp.isSun;
  const tcls=temp.cls;
    const privCommOf=t=>t.kind==="sunday"||t.cls===1||t.kind==="ember"||t.kind==="octave"&&t.oct==="Christmas"||t.season==="Lent"||t.season==="Passiontide"||t.season==="Advent"||t.kind==="vigil";
  if(otherSun)comms.push(otherSun.name);
  if(!main){ cel=temp; }
  else if(main.transferred){ cel=main; if(tcls<=3)comms.push(temp.name) }
  else if(tcls===1 && temp.priv){
    // class I temporal (privileged)
    if(main.cls===1){
      if(!main.transferredHandled){ // transfer forward
        cel=temp;omitted.push(main.name+" → transferred");
      }
    } else { cel=temp; omitted.push(main.name+(temp.nocomm?" (omitted)":" (omitted; no commemoration on this day)")); }
  }
  else if(tcls===1 && isSunday){ // class I Sunday (Advent, Lent, Passiontide, Low Sunday, Easter, Pentecost, Trinity)
    if(main.cls===1){cel=temp;omitted.push(main.name+" → transferred")}
    else {cel=temp;omitted.push(main.name+" (omitted this year)")}
  }
  else if(isSunday && tcls===2){
    if(main.cls===1 || (main.cls===2&&main.flags.includes("L"))){cel=main;comms.push(temp.name)}
    else if(main.cls===2){cel=temp;comms.push(main.name)}
    else {cel=temp;omitted.push(main.name+" (omitted this year)")}
  }
  else if(tcls===1){ // non-privileged class I temporal? (none) fallthrough
    cel=main.cls===1?main:temp; if(cel===main)comms.push(temp.name); else omitted.push(main.name+" (omitted)");
  }
  else if(tcls===2){ // class II feria/vigil/octave day (Ember, Dec 17–23, Christmas octave day, Vigil of Ascension)
    if(main.cls<=2){cel=main;comms.push(temp.name)}
    else {cel=temp;comms.push(main.name)}
  }
  else if(tcls===3){ // Lent/Passiontide/Advent feria
    if(main.cls<=2){cel=main;comms.push(temp.name)}
    else {cel=main;comms.push(temp.name);choice="Ad libitum: Mass of the feria with commemoration of "+main.name+", or Mass of the feast with commemoration of the feria.";}
  }
  else { // class IV feria
    cel=main;
  }
  // commemorations from sanctoral companions
  const limit = cel.cls===1 ? 0 : (cel.cls===2 ? 1 : 2);
  const privs=comms.slice(); // temporal comms (privileged) always
  let ordinary=[];
  if(cel===main){ ordinary=main.comms.slice(); }
  else if(main && cel!==main && !omitted.length && comms.includes(main.name)) ordinary=main.comms.slice();
  commOnly.forEach(c=>{ordinary.push(c.name);c.comms.forEach(x=>ordinary.push(x))});
  if(cel.cls===1 || isSunday){ /* class I days and Sundays: privileged commemorations only */ ordinary=[] }
  let final=privs.concat(ordinary);
  const maxTotal=cel.cls===1?(privs.length?privs.length:0):(cel.cls===2?Math.max(1,privs.length):Math.max(2,privs.length));
  if(cel.cls===1)final=privs; else final=final.slice(0,maxTotal);
  if(cel.nocomm)final=[];
  // markers (rogations) become commemorations/notes
  markers.forEach(mk=>{notes.push(mk.name+": "+mk.note)});
  // color
  let color=cel.color;
  // Mass line
  if(cel===temp){
    massLine=temp.mass||(temp.kind==="sunday"?"Proper Mass of the Sunday":temp.kind==="ember"?"Proper Mass of the Ember day":temp.kind==="vigil"?"Proper Mass of the Vigil":"Proper Mass of the day");
  } else {
    massLine=(main.transferred?"Mass of the feast (transferred from "+main.from+")":"Mass of the feast (Proper of Saints, "+d+" "+MON[m-1].slice(0,3)+", or Common)");
  }
  // preface
  let pref=cel.pref;
  if(!pref){
    if(cel===temp)pref=temp.kind==="sunday"?(season==="Time after Epiphany"||season==="Time after Pentecost"||season==="Septuagesima"?"Trinity":SEASON_PREF[season].split(" ")[0]):SEASON_PREF[season].split(" (")[0];
    else{
      const f=main.flags;
      if(f.includes("b"))pref="Blessed Virgin Mary";
      else if(f.replace("leap","").includes("a")&&!/Evangelist|Mark|Luke/.test(main.name))pref="Apostles";
      else if(f.replace("leap","").includes("a"))pref="Apostles";
      else if(f.includes("j"))pref="St Joseph";
      else if(f.includes("L")&&/Transfiguration|Baptism/.test(main.name))pref="Nativity";
      else if(f.includes("L")&&/Cross|Blood/.test(main.name))pref="Holy Cross";
      else if(f.includes("souls"))pref="of the Dead";
      else if(/Holy Family|Name of Jesus|Epiphany/.test(main.name))pref="Nativity";
      else pref= season==="Lent"?"Lent":season==="Passiontide"?"Holy Cross":season==="Paschaltide"?"Easter":season==="Christmastide"?"Nativity":"Common";
    }
  }
  // Gloria / Credo
  let gloria,credo;
  if(cel===temp){
    gloria=temp.gloria!==undefined?temp.gloria:(temp.kind==="sunday"&&!["Advent","Septuagesima","Lent","Passiontide"].includes(season))||temp.kind==="feast"||temp.kind==="octave"||(temp.kind==="feria"&&temp.cls===4&&season==="Paschaltide")||temp.name==="Ascension of Our Lord"||temp.name==="Maundy Thursday (In Cena Domini)";
    if(temp.kind==="ember"&&temp.oct==="Pentecost")gloria=true;
    credo=temp.kind==="sunday"||temp.cls===1&&temp.kind!=="feria"||temp.kind==="octave"||temp.isSun;
    if(temp.name&&/Good Friday|Holy Saturday|Ash Wednesday|Holy Week/.test(temp.name)){credo=false;gloria=false}
    if(temp.kind==="vigil"&&temp.color==="violet")gloria=false;
  } else {
    gloria=!(main.flags.includes("v")||main.flags.includes("souls"));
    credo=main.cls===1||main.flags.replace("leap","").includes("a")||main.flags.includes("b")||main.flags.includes("d")||main.flags.includes("L")||main.flags.includes("j")||!!temp.oct;
    if(main.flags.includes("souls"))credo=false;
  }
  if(isSunday&&cel!==temp)credo=true;
  // Holy day
  const univHDO=(main&&main.flags.includes("hdo")&&cel===main)||(cel===temp&&!!temp.hdo)||isSunday;
  const usHDO=isSunday||(univHDO&&/^(Octave of the Nativity|Ascension|Assumption|All Saints|Immaculate Conception|Nativity of Our Lord)/.test(cel.name||""));
  const hdoName=univHDO&&!isSunday?cel.name:null;
  // fasting (1917 Code)
  let fast=null,fastNotes=[];
  const inLent=dt>=Y.ash&&dt<Y.E&&dow!==0;
  if(temp.fast)fast=temp.fast;
  if(inLent){ if(dow===5||dow===6||K(dt)===K(Y.ash))fast="fastabs"; else if(!fast)fast="fast"; }
  if(K(dt)===K(add(Y.E,-1)))fastNotes.push("Holy Saturday: fast and abstinence through the whole day (1957 rule; before 1957 it ended at noon).");
  // vigils with fast: Pentecost, Assumption (14 Aug), All Saints (31 Oct), Christmas (24 Dec)
  const vigFast=[[8,14,"Vigil of the Assumption"],[10,31,"Vigil of All Saints"],[12,24,"Vigil of the Nativity"]];
  vigFast.forEach(v=>{if(m===v[0]&&d===v[1]){if(dow===0)fastNotes.push(v[2]+": fast not anticipated (falls on Sunday).");else fast="fastabs"}});
  if(opts.strict){ // older custom (pre-1917): vigils of Apostles etc.
    const old=[[6,23,"Vigil of St John the Baptist"],[6,28,"Vigil of Sts Peter & Paul"],[7,24,"Vigil of St James"],[8,9,"Vigil of St Lawrence"],[8,23,"Vigil of St Bartholomew"],[9,20,"Vigil of St Matthew"],[10,27,"Vigil of Sts Simon & Jude"],[11,29,"Vigil of St Andrew"],[12,20,"Vigil of St Thomas"]];
    old.forEach(v=>{if(m===v[0]&&d===v[1]&&dow!==0&&!fast){fast="fastabs";fastNotes.push(v[2]+": fast by older custom (pre-1917).")}});
    if(season==="Advent"&&(dow===3)&&!fast){fast="abs";fastNotes.push("Advent Wednesday abstinence (older local custom).")}
  }
  if(dow===5&&!fast)fast="abs";
  // law ceases on Sundays and (outside Lent) on holy days of obligation
  if(dow===0)fast=null;
  if(hdoName&&!inLent&&fast){fastNotes.push("Law of fast/abstinence ceases: holy day of obligation outside Lent (c. 1252 §4).");fast=null}
  // indulgences
  let ind=[];
  const addI=k=>{(INDUL[k]||[]).forEach(x=>ind.push(x))};
  if(m===1&&d===25)addI("jan25");
  if(inLent&&dow===5&&dt<add(Y.E,-2))addI("lentfri");
  if(temp.ind)addI(temp.ind);
  if(m===6&&d===29)addI("jun29");
  if(m===8&&d===2)addI("aug2");
  if(m===11&&d>=1&&d<=8)addI("nov1_8");
  if(m===11&&d===2)addI("nov2");
  if(m===12&&d===31)addI("dec31");
  if(m===10&&d===31)notes.push("Vigil of All Saints: liturgical vigil dropped in 1955; the fast and abstinence remain under the 1917 Code.");
  // Vigil fast on 31 Oct note handled above
  return {dt,iso:iso(dt),dow,season,cel:{name:cel.name||temp.name,cls:cel.cls,kind:cel.kind||"feast"},color,comms:final,omitted,choice,massLine,pref,gloria,credo,
    isSunday,univHDO,usHDO,hdoName,fast,fastNotes,ind,notes,markers:markers.map(x=>x.name),
    ember:temp.kind==="ember",rogation:markers.length>0||temp.kind==="rogation",vigil:temp.kind==="vigil"||(main&&cel===main&&main.flags.includes("v"))||(main&&main.flags.includes("v")&&comms.includes(main.name)),
    octave:temp.oct||null,transferredIn:main&&main.transferred?main.from:null};
}

/* transfers of class I feasts impeded by class I days (computed once per year) */
function computeTransfers(Y,y,opts){
  Y.transfers=[];
  const probe=dt=>computeDay(dt,Y,opts);
  for(let m=1;m<=12;m++)for(let d=1;d<=31;d++){
    const dt=D(y,m,d);if(dt.getMonth()!==m-1)continue;
    const r=probe(dt);
    r.omitted.filter(o=>o.includes("→ transferred")).forEach(o=>{
      const name=o.replace(" → transferred","");
      const feast=S.find(s=>s[2]===name);if(!feast)return;
      let to=add(dt,1);
      for(let i=0;i<10;i++){const rr=probe(to);if(rr.cel.cls>=3||(rr.cel.cls===2&&rr.cel.kind==="feria"))break;to=add(to,1)}
      Y.transfers.push({from:d+" "+MON[m-1].slice(0,3),to,feast:{m,d,name:feast[2],cls:1,color:feast[4],comms:feast[5]||[],flags:feast[6]||""}});
    });
  }
}


window.ORDO={buildYear,computeTransfers,computeDay,D,DOW,MON,FASTLAW,PLEN_COND,DAILY_PLEN};
})();
