var wms_layers = [];

var format_INFRASTRUKTURPERSAMPAHAN_0 = new ol.format.GeoJSON();
var features_INFRASTRUKTURPERSAMPAHAN_0 = format_INFRASTRUKTURPERSAMPAHAN_0.readFeatures(json_INFRASTRUKTURPERSAMPAHAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURPERSAMPAHAN_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURPERSAMPAHAN_0.addFeatures(features_INFRASTRUKTURPERSAMPAHAN_0);
var lyr_INFRASTRUKTURPERSAMPAHAN_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURPERSAMPAHAN_0, 
                style: style_INFRASTRUKTURPERSAMPAHAN_0,
                popuplayertitle: "INFRASTRUKTUR PERSAMPAHAN",
                interactive: true,
    title: 'INFRASTRUKTUR PERSAMPAHAN<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_0_0.png" /> Tempat Penampungan Sementara (TPS)<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_0_1.png" /> Tempat Pengelolaan Sampah Reuse, Reduce, Recycle (TPS3R)<br />'
        });
var format_JARINGANSDAIR_1 = new ol.format.GeoJSON();
var features_JARINGANSDAIR_1 = format_JARINGANSDAIR_1.readFeatures(json_JARINGANSDAIR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANSDAIR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANSDAIR_1.addFeatures(features_JARINGANSDAIR_1);
var lyr_JARINGANSDAIR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANSDAIR_1, 
                style: style_JARINGANSDAIR_1,
                popuplayertitle: "JARINGAN SD AIR",
                interactive: true,
    title: 'JARINGAN SD AIR<br />\
    <img src="styles/legend/JARINGANSDAIR_1_0.png" /> Jaringan Irigasi Primer<br />\
    <img src="styles/legend/JARINGANSDAIR_1_1.png" /> Jaringan Irigasi Sekunder<br />\
    <img src="styles/legend/JARINGANSDAIR_1_2.png" /> Jaringan Irigasi Tersier<br />'
        });
var format_INFRASTRUKTURSDAIR_2 = new ol.format.GeoJSON();
var features_INFRASTRUKTURSDAIR_2 = format_INFRASTRUKTURSDAIR_2.readFeatures(json_INFRASTRUKTURSDAIR_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURSDAIR_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURSDAIR_2.addFeatures(features_INFRASTRUKTURSDAIR_2);
var lyr_INFRASTRUKTURSDAIR_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURSDAIR_2, 
                style: style_INFRASTRUKTURSDAIR_2,
                popuplayertitle: "INFRASTRUKTUR SD AIR",
                interactive: true,
    title: 'INFRASTRUKTUR SD AIR<br />\
    <img src="styles/legend/INFRASTRUKTURSDAIR_2_0.png" /> Pintu Air<br />\
    <img src="styles/legend/INFRASTRUKTURSDAIR_2_1.png" /> Prasarana Irigasi<br />'
        });
var format_INFRASTRUKTURTELEKOMUNIKASI_3 = new ol.format.GeoJSON();
var features_INFRASTRUKTURTELEKOMUNIKASI_3 = format_INFRASTRUKTURTELEKOMUNIKASI_3.readFeatures(json_INFRASTRUKTURTELEKOMUNIKASI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURTELEKOMUNIKASI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURTELEKOMUNIKASI_3.addFeatures(features_INFRASTRUKTURTELEKOMUNIKASI_3);
var lyr_INFRASTRUKTURTELEKOMUNIKASI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURTELEKOMUNIKASI_3, 
                style: style_INFRASTRUKTURTELEKOMUNIKASI_3,
                popuplayertitle: "INFRASTRUKTUR TELEKOMUNIKASI",
                interactive: true,
    title: 'INFRASTRUKTUR TELEKOMUNIKASI<br />\
    <img src="styles/legend/INFRASTRUKTURTELEKOMUNIKASI_3_0.png" /> Kotak Pembagi<br />\
    <img src="styles/legend/INFRASTRUKTURTELEKOMUNIKASI_3_1.png" /> Menara Base Transceiver Station (BTS)<br />'
        });
var format_JARINGANLIMBAH_4 = new ol.format.GeoJSON();
var features_JARINGANLIMBAH_4 = format_JARINGANLIMBAH_4.readFeatures(json_JARINGANLIMBAH_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANLIMBAH_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANLIMBAH_4.addFeatures(features_JARINGANLIMBAH_4);
var lyr_JARINGANLIMBAH_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANLIMBAH_4, 
                style: style_JARINGANLIMBAH_4,
                popuplayertitle: "JARINGAN LIMBAH",
                interactive: true,
    title: 'JARINGAN LIMBAH<br />\
    <img src="styles/legend/JARINGANLIMBAH_4_0.png" /> <br />'
        });
var format_INFRASTRUKTURLIMBAH_5 = new ol.format.GeoJSON();
var features_INFRASTRUKTURLIMBAH_5 = format_INFRASTRUKTURLIMBAH_5.readFeatures(json_INFRASTRUKTURLIMBAH_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURLIMBAH_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURLIMBAH_5.addFeatures(features_INFRASTRUKTURLIMBAH_5);
var lyr_INFRASTRUKTURLIMBAH_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURLIMBAH_5, 
                style: style_INFRASTRUKTURLIMBAH_5,
                popuplayertitle: "INFRASTRUKTUR LIMBAH",
                interactive: true,
    title: 'INFRASTRUKTUR LIMBAH<br />\
    <img src="styles/legend/INFRASTRUKTURLIMBAH_5_0.png" /> IPAL Skala Kawasan Tertentu/Permukiman<br />'
        });
var format_JARINGANENERGI_6 = new ol.format.GeoJSON();
var features_JARINGANENERGI_6 = format_JARINGANENERGI_6.readFeatures(json_JARINGANENERGI_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANENERGI_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANENERGI_6.addFeatures(features_JARINGANENERGI_6);
var lyr_JARINGANENERGI_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANENERGI_6, 
                style: style_JARINGANENERGI_6,
                popuplayertitle: "JARINGAN ENERGI",
                interactive: true,
    title: 'JARINGAN ENERGI<br />\
    <img src="styles/legend/JARINGANENERGI_6_0.png" /> Saluran Udara Tegangan Menengah (SUTM)<br />\
    <img src="styles/legend/JARINGANENERGI_6_1.png" /> Saluran Udara Tegangan Rendah (SUTR)<br />\
    <img src="styles/legend/JARINGANENERGI_6_2.png" /> Saluran Udara Tegangan Tinggi (SUTT)<br />'
        });
var format_INFRASTRUKTURENERGI_7 = new ol.format.GeoJSON();
var features_INFRASTRUKTURENERGI_7 = format_INFRASTRUKTURENERGI_7.readFeatures(json_INFRASTRUKTURENERGI_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURENERGI_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURENERGI_7.addFeatures(features_INFRASTRUKTURENERGI_7);
var lyr_INFRASTRUKTURENERGI_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURENERGI_7, 
                style: style_INFRASTRUKTURENERGI_7,
                popuplayertitle: "INFRASTRUKTUR ENERGI",
                interactive: true,
    title: 'INFRASTRUKTUR ENERGI<br />\
    <img src="styles/legend/INFRASTRUKTURENERGI_7_0.png" /> Gardu Distribusi<br />'
        });
var format_JARINGANDRAINASE_8 = new ol.format.GeoJSON();
var features_JARINGANDRAINASE_8 = format_JARINGANDRAINASE_8.readFeatures(json_JARINGANDRAINASE_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANDRAINASE_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANDRAINASE_8.addFeatures(features_JARINGANDRAINASE_8);
var lyr_JARINGANDRAINASE_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANDRAINASE_8, 
                style: style_JARINGANDRAINASE_8,
                popuplayertitle: "JARINGAN DRAINASE",
                interactive: true,
    title: 'JARINGAN DRAINASE<br />\
    <img src="styles/legend/JARINGANDRAINASE_8_0.png" /> Jaringan Drainase Primer<br />\
    <img src="styles/legend/JARINGANDRAINASE_8_1.png" /> Jaringan Drainase Sekunder<br />\
    <img src="styles/legend/JARINGANDRAINASE_8_2.png" /> Jaringan Drainase Tersier<br />'
        });
var format_INFRASTRUKTURDRAINASE_9 = new ol.format.GeoJSON();
var features_INFRASTRUKTURDRAINASE_9 = format_INFRASTRUKTURDRAINASE_9.readFeatures(json_INFRASTRUKTURDRAINASE_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURDRAINASE_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURDRAINASE_9.addFeatures(features_INFRASTRUKTURDRAINASE_9);
var lyr_INFRASTRUKTURDRAINASE_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURDRAINASE_9, 
                style: style_INFRASTRUKTURDRAINASE_9,
                popuplayertitle: "INFRASTRUKTUR DRAINASE",
                interactive: true,
                title: '<img src="styles/legend/INFRASTRUKTURDRAINASE_9.png" /> INFRASTRUKTUR DRAINASE'
            });
var format_JARINGANAIRMINUM_10 = new ol.format.GeoJSON();
var features_JARINGANAIRMINUM_10 = format_JARINGANAIRMINUM_10.readFeatures(json_JARINGANAIRMINUM_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANAIRMINUM_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANAIRMINUM_10.addFeatures(features_JARINGANAIRMINUM_10);
var lyr_JARINGANAIRMINUM_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANAIRMINUM_10, 
                style: style_JARINGANAIRMINUM_10,
                popuplayertitle: "JARINGAN AIR MINUM",
                interactive: true,
    title: 'JARINGAN AIR MINUM<br />\
    <img src="styles/legend/JARINGANAIRMINUM_10_0.png" /> Jaringan Distribusi Pembagi<br />'
        });
var format_JARINGANTRANSPORTASI_11 = new ol.format.GeoJSON();
var features_JARINGANTRANSPORTASI_11 = format_JARINGANTRANSPORTASI_11.readFeatures(json_JARINGANTRANSPORTASI_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANTRANSPORTASI_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANTRANSPORTASI_11.addFeatures(features_JARINGANTRANSPORTASI_11);
var lyr_JARINGANTRANSPORTASI_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANTRANSPORTASI_11, 
                style: style_JARINGANTRANSPORTASI_11,
                popuplayertitle: "JARINGAN TRANSPORTASI",
                interactive: true,
    title: 'JARINGAN TRANSPORTASI<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_0.png" /> Jalan Arteri Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_1.png" /> Jalan Kolektor Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_2.png" /> Jalan Kolektor Sekunder<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_3.png" /> Jalan Lingkungan Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_4.png" /> Jalan Lokal Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_5.png" /> Jalan Tol<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_11_6.png" /> Jaringan Jalur Kereta Api Antarkota<br />'
        });
var format_INFRASTRUKTURTRANSPORTASI_12 = new ol.format.GeoJSON();
var features_INFRASTRUKTURTRANSPORTASI_12 = format_INFRASTRUKTURTRANSPORTASI_12.readFeatures(json_INFRASTRUKTURTRANSPORTASI_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURTRANSPORTASI_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURTRANSPORTASI_12.addFeatures(features_INFRASTRUKTURTRANSPORTASI_12);
var lyr_INFRASTRUKTURTRANSPORTASI_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURTRANSPORTASI_12, 
                style: style_INFRASTRUKTURTRANSPORTASI_12,
                popuplayertitle: "INFRASTRUKTUR TRANSPORTASI",
                interactive: true,
    title: 'INFRASTRUKTUR TRANSPORTASI<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_12_0.png" /> Halte<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_12_1.png" /> Jembatan<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_12_2.png" /> Stasiun Penumpang Kecil<br />'
        });
var group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI = new ol.layer.Group({
                                layers: [lyr_JARINGANTRANSPORTASI_11,lyr_INFRASTRUKTURTRANSPORTASI_12,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG SISTEM TRANSPORTASI"});
var group_RENCANASTRUKTURRUANGAIRMINUM = new ol.layer.Group({
                                layers: [lyr_JARINGANAIRMINUM_10,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG AIR MINUM"});
var group_RENCANASTRUKTURRUANGDRAINASE = new ol.layer.Group({
                                layers: [lyr_JARINGANDRAINASE_8,lyr_INFRASTRUKTURDRAINASE_9,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG DRAINASE"});
var group_RENCANASTRUKTURRUANGENERGI = new ol.layer.Group({
                                layers: [lyr_JARINGANENERGI_6,lyr_INFRASTRUKTURENERGI_7,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG ENERGI"});
var group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3 = new ol.layer.Group({
                                layers: [lyr_JARINGANLIMBAH_4,lyr_INFRASTRUKTURLIMBAH_5,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG AIR LIMBAH DAN B3"});
var group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURTELEKOMUNIKASI_3,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG AIR TELEKOMUNIKASI"});
var group_RENCANASTRUKTURRUANGSUMBERDAYAAIR = new ol.layer.Group({
                                layers: [lyr_JARINGANSDAIR_1,lyr_INFRASTRUKTURSDAIR_2,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG SUMBER DAYA AIR"});
var group_RENCANASTRUKTURRUANGPERSAMPAHAN = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURPERSAMPAHAN_0,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG PERSAMPAHAN"});

lyr_INFRASTRUKTURPERSAMPAHAN_0.setVisible(false);lyr_JARINGANSDAIR_1.setVisible(false);lyr_INFRASTRUKTURSDAIR_2.setVisible(false);lyr_INFRASTRUKTURTELEKOMUNIKASI_3.setVisible(false);lyr_JARINGANLIMBAH_4.setVisible(false);lyr_INFRASTRUKTURLIMBAH_5.setVisible(false);lyr_JARINGANENERGI_6.setVisible(false);lyr_INFRASTRUKTURENERGI_7.setVisible(false);lyr_JARINGANDRAINASE_8.setVisible(false);lyr_INFRASTRUKTURDRAINASE_9.setVisible(false);lyr_JARINGANAIRMINUM_10.setVisible(false);lyr_JARINGANTRANSPORTASI_11.setVisible(false);lyr_INFRASTRUKTURTRANSPORTASI_12.setVisible(false);
var layersList = [group_RENCANASTRUKTURRUANGPERSAMPAHAN,group_RENCANASTRUKTURRUANGSUMBERDAYAAIR,group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI,group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3,group_RENCANASTRUKTURRUANGENERGI,group_RENCANASTRUKTURRUANGDRAINASE,group_RENCANASTRUKTURRUANGAIRMINUM,group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI];
lyr_INFRASTRUKTURPERSAMPAHAN_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANSDAIR_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURSDAIR_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANLIMBAH_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURLIMBAH_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANENERGI_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURENERGI_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANDRAINASE_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURDRAINASE_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANAIRMINUM_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_JARINGANTRANSPORTASI_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURTRANSPORTASI_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_INFRASTRUKTURPERSAMPAHAN_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANSDAIR_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURSDAIR_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANLIMBAH_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURLIMBAH_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANENERGI_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURENERGI_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANDRAINASE_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURDRAINASE_9.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', });
lyr_JARINGANAIRMINUM_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_JARINGANTRANSPORTASI_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURTRANSPORTASI_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_INFRASTRUKTURPERSAMPAHAN_0.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANSDAIR_1.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURSDAIR_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANLIMBAH_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURLIMBAH_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANENERGI_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURENERGI_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANDRAINASE_8.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURDRAINASE_9.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANAIRMINUM_10.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_JARINGANTRANSPORTASI_11.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURTRANSPORTASI_12.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_INFRASTRUKTURTRANSPORTASI_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});