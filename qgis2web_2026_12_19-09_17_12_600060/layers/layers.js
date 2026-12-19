var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupan_lahan_FIX2_1 = new ol.format.GeoJSON();
var features_tutupan_lahan_FIX2_1 = format_tutupan_lahan_FIX2_1.readFeatures(json_tutupan_lahan_FIX2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupan_lahan_FIX2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupan_lahan_FIX2_1.addFeatures(features_tutupan_lahan_FIX2_1);
var lyr_tutupan_lahan_FIX2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupan_lahan_FIX2_1, 
                style: style_tutupan_lahan_FIX2_1,
                popuplayertitle: 'tutupan_lahan_FIX2',
                interactive: true,
    title: 'tutupan_lahan_FIX2<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_0.png" /> empang<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_1.png" /> hutan<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_2.png" /> kebun<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_3.png" /> ladang<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_4.png" /> lahan kosong<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_5.png" /> padang rumput<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_6.png" /> pemukiman<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_7.png" /> sawah<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_8.png" /> semak belukar<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_9.png" /> sungai<br />\
    <img src="styles/legend/tutupan_lahan_FIX2_1_10.png" /> <br />' });

lyr_ESRITopo_0.setVisible(true);lyr_tutupan_lahan_FIX2_1.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_tutupan_lahan_FIX2_1];
lyr_tutupan_lahan_FIX2_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'jenis tutu': 'jenis tutu', 'nilai CP': 'nilai CP', 'tutupan_fi': 'tutupan_fi', });
lyr_tutupan_lahan_FIX2_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'jenis tutu': 'TextEdit', 'nilai CP': 'TextEdit', 'tutupan_fi': 'TextEdit', });
lyr_tutupan_lahan_FIX2_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'jenis tutu': 'inline label - always visible', 'nilai CP': 'inline label - always visible', 'tutupan_fi': 'no label', });
lyr_tutupan_lahan_FIX2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'multiply';
});