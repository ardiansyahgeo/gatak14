var wms_layers = [];


        var lyr_googlehybrid_0 = new ol.layer.Tile({
            'title': 'google  hybrid',
            //'type': 'base',
            'opacity': 0.700000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_googleimagery_1 = new ol.layer.Tile({
            'title': 'google imagery',
            //'type': 'base',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_JARINGANPRASARANALAIN_2 = new ol.format.GeoJSON();
var features_JARINGANPRASARANALAIN_2 = format_JARINGANPRASARANALAIN_2.readFeatures(json_JARINGANPRASARANALAIN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANPRASARANALAIN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANPRASARANALAIN_2.addFeatures(features_JARINGANPRASARANALAIN_2);
var lyr_JARINGANPRASARANALAIN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANPRASARANALAIN_2, 
                style: style_JARINGANPRASARANALAIN_2,
                popuplayertitle: "JARINGAN PRASARANA LAIN",
                interactive: true,
    title: 'JARINGAN PRASARANA LAIN<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_2_0.png" /> Jalur Evakuasi Bencana<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_2_1.png" /> Jaringan Pejalan Kaki<br />'
        });
var format_SR_PRASARANLAIN_3 = new ol.format.GeoJSON();
var features_SR_PRASARANLAIN_3 = format_SR_PRASARANLAIN_3.readFeatures(json_SR_PRASARANLAIN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SR_PRASARANLAIN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SR_PRASARANLAIN_3.addFeatures(features_SR_PRASARANLAIN_3);
var lyr_SR_PRASARANLAIN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SR_PRASARANLAIN_3, 
                style: style_SR_PRASARANLAIN_3,
                popuplayertitle: "SR_PRASARANLAIN",
                interactive: true,
    title: 'SR_PRASARANLAIN<br />\
    <img src="styles/legend/SR_PRASARANLAIN_3_0.png" /> Tempat Evakuasi Sementara<br />'
        });
var format_SISTEMPUSATPELAYANAN_4 = new ol.format.GeoJSON();
var features_SISTEMPUSATPELAYANAN_4 = format_SISTEMPUSATPELAYANAN_4.readFeatures(json_SISTEMPUSATPELAYANAN_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SISTEMPUSATPELAYANAN_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SISTEMPUSATPELAYANAN_4.addFeatures(features_SISTEMPUSATPELAYANAN_4);
var lyr_SISTEMPUSATPELAYANAN_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SISTEMPUSATPELAYANAN_4, 
                style: style_SISTEMPUSATPELAYANAN_4,
                popuplayertitle: "SISTEM PUSAT PELAYANAN",
                interactive: true,
                title: '<img src="styles/legend/SISTEMPUSATPELAYANAN_4.png" /> SISTEM PUSAT PELAYANAN'
            });
var group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN = new ol.layer.Group({
                                layers: [lyr_SISTEMPUSATPELAYANAN_4,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG SISTEM PUSAT PELAYANAN"});
var group_RENCANASTRUKTURRUANGPRASARANALAIN = new ol.layer.Group({
                                layers: [lyr_JARINGANPRASARANALAIN_2,lyr_SR_PRASARANLAIN_3,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG PRASARANA LAIN"});

lyr_googlehybrid_0.setVisible(false);lyr_googleimagery_1.setVisible(true);lyr_JARINGANPRASARANALAIN_2.setVisible(true);lyr_SR_PRASARANLAIN_3.setVisible(true);lyr_SISTEMPUSATPELAYANAN_4.setVisible(true);
var layersList = [lyr_googlehybrid_0,lyr_googleimagery_1,group_RENCANASTRUKTURRUANGPRASARANALAIN,group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN];
lyr_JARINGANPRASARANALAIN_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_SR_PRASARANLAIN_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_SISTEMPUSATPELAYANAN_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANPRASARANALAIN_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_SR_PRASARANLAIN_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_SISTEMPUSATPELAYANAN_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANPRASARANALAIN_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'Shape_Length': 'no label', });
lyr_SR_PRASARANLAIN_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', });
lyr_SISTEMPUSATPELAYANAN_4.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', });
lyr_SISTEMPUSATPELAYANAN_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});