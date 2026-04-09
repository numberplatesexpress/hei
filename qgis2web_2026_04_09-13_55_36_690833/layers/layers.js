var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Cladiricucadastru_1 = new ol.format.GeoJSON();
var features_Cladiricucadastru_1 = format_Cladiricucadastru_1.readFeatures(json_Cladiricucadastru_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cladiricucadastru_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cladiricucadastru_1.addFeatures(features_Cladiricucadastru_1);
var lyr_Cladiricucadastru_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cladiricucadastru_1, 
                style: style_Cladiricucadastru_1,
                popuplayertitle: 'Cladiri cu cadastru',
                interactive: true,
                title: '<img src="styles/legend/Cladiricucadastru_1.png" /> Cladiri cu cadastru'
            });
var format_Cladirifaracadastru_2 = new ol.format.GeoJSON();
var features_Cladirifaracadastru_2 = format_Cladirifaracadastru_2.readFeatures(json_Cladirifaracadastru_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cladirifaracadastru_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cladirifaracadastru_2.addFeatures(features_Cladirifaracadastru_2);
var lyr_Cladirifaracadastru_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cladirifaracadastru_2, 
                style: style_Cladirifaracadastru_2,
                popuplayertitle: 'Cladiri fara cadastru',
                interactive: true,
                title: '<img src="styles/legend/Cladirifaracadastru_2.png" /> Cladiri fara cadastru'
            });
var format_Terenfaracadastru_3 = new ol.format.GeoJSON();
var features_Terenfaracadastru_3 = format_Terenfaracadastru_3.readFeatures(json_Terenfaracadastru_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Terenfaracadastru_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Terenfaracadastru_3.addFeatures(features_Terenfaracadastru_3);
var lyr_Terenfaracadastru_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Terenfaracadastru_3, 
                style: style_Terenfaracadastru_3,
                popuplayertitle: 'Teren fara cadastru',
                interactive: true,
                title: '<img src="styles/legend/Terenfaracadastru_3.png" /> Teren fara cadastru'
            });
var format_Terenuricucadastru_4 = new ol.format.GeoJSON();
var features_Terenuricucadastru_4 = format_Terenuricucadastru_4.readFeatures(json_Terenuricucadastru_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Terenuricucadastru_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Terenuricucadastru_4.addFeatures(features_Terenuricucadastru_4);
var lyr_Terenuricucadastru_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Terenuricucadastru_4, 
                style: style_Terenuricucadastru_4,
                popuplayertitle: 'Terenuri cu cadastru',
                interactive: true,
                title: '<img src="styles/legend/Terenuricucadastru_4.png" /> Terenuri cu cadastru'
            });
var format_Strazi_5 = new ol.format.GeoJSON();
var features_Strazi_5 = format_Strazi_5.readFeatures(json_Strazi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Strazi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Strazi_5.addFeatures(features_Strazi_5);
var lyr_Strazi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Strazi_5, 
                style: style_Strazi_5,
                popuplayertitle: 'Strazi',
                interactive: true,
    title: 'Strazi<br />\
    <img src="styles/legend/Strazi_5_0.png" /> <br />\
    <img src="styles/legend/Strazi_5_1.png" /> Strada Borș<br />\
    <img src="styles/legend/Strazi_5_2.png" /> Strada Capu Satului<br />\
    <img src="styles/legend/Strazi_5_3.png" /> Strada Chelari<br />\
    <img src="styles/legend/Strazi_5_4.png" /> Strada Delniț<br />\
    <img src="styles/legend/Strazi_5_5.png" /> Strada Grui<br />\
    <img src="styles/legend/Strazi_5_6.png" /> Strada Hodaie Gogon<br />\
    <img src="styles/legend/Strazi_5_7.png" /> Strada Înfundată<br />\
    <img src="styles/legend/Strazi_5_8.png" /> Strada Joseni<br />\
    <img src="styles/legend/Strazi_5_9.png" /> Strada La Curteanu<br />\
    <img src="styles/legend/Strazi_5_10.png" /> Strada La Părău<br />\
    <img src="styles/legend/Strazi_5_11.png" /> Strada Luncii<br />\
    <img src="styles/legend/Strazi_5_12.png" /> Strada Luncuță<br />\
    <img src="styles/legend/Strazi_5_13.png" /> Strada Morii<br />\
    <img src="styles/legend/Strazi_5_14.png" /> Strada Principală<br />\
    <img src="styles/legend/Strazi_5_15.png" /> Strada Sărăturii<br />\
    <img src="styles/legend/Strazi_5_16.png" /> Strada Școala Veche<br />\
    <img src="styles/legend/Strazi_5_17.png" /> Strada Siliman<br />\
    <img src="styles/legend/Strazi_5_18.png" /> Strada Șipot<br />\
    <img src="styles/legend/Strazi_5_19.png" /> Strada Spre Mănăstire<br />\
    <img src="styles/legend/Strazi_5_20.png" /> Strada Spre Pârloage<br />\
    <img src="styles/legend/Strazi_5_21.png" /> Strada Sub Coasta<br />\
    <img src="styles/legend/Strazi_5_22.png" /> Strada Sub Coastă<br />\
    <img src="styles/legend/Strazi_5_23.png" /> Strada Sub Curte<br />\
    <img src="styles/legend/Strazi_5_24.png" /> Strada Sub Deal<br />\
    <img src="styles/legend/Strazi_5_25.png" /> Strada Sub Vii<br />\
    <img src="styles/legend/Strazi_5_26.png" /> Strada Suseni<br />\
    <img src="styles/legend/Strazi_5_27.png" /> Strada Tina Neagra<br />\
    <img src="styles/legend/Strazi_5_28.png" /> Strada Victoria<br />' });
var format_LimitaIntravilan_6 = new ol.format.GeoJSON();
var features_LimitaIntravilan_6 = format_LimitaIntravilan_6.readFeatures(json_LimitaIntravilan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitaIntravilan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitaIntravilan_6.addFeatures(features_LimitaIntravilan_6);
var lyr_LimitaIntravilan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitaIntravilan_6, 
                style: style_LimitaIntravilan_6,
                popuplayertitle: 'Limita Intravilan',
                interactive: true,
                title: '<img src="styles/legend/LimitaIntravilan_6.png" /> Limita Intravilan'
            });
var format_Numereadministrative_7 = new ol.format.GeoJSON();
var features_Numereadministrative_7 = format_Numereadministrative_7.readFeatures(json_Numereadministrative_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numereadministrative_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numereadministrative_7.addFeatures(features_Numereadministrative_7);
var lyr_Numereadministrative_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numereadministrative_7, 
                style: style_Numereadministrative_7,
                popuplayertitle: 'Numere administrative',
                interactive: true,
                title: '<img src="styles/legend/Numereadministrative_7.png" /> Numere administrative'
            });
var format_LimitaUAT_8 = new ol.format.GeoJSON();
var features_LimitaUAT_8 = format_LimitaUAT_8.readFeatures(json_LimitaUAT_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitaUAT_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitaUAT_8.addFeatures(features_LimitaUAT_8);
var lyr_LimitaUAT_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitaUAT_8, 
                style: style_LimitaUAT_8,
                popuplayertitle: 'Limita UAT',
                interactive: true,
                title: '<img src="styles/legend/LimitaUAT_8.png" /> Limita UAT'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Cladiricucadastru_1.setVisible(true);lyr_Cladirifaracadastru_2.setVisible(true);lyr_Terenfaracadastru_3.setVisible(true);lyr_Terenuricucadastru_4.setVisible(true);lyr_Strazi_5.setVisible(true);lyr_LimitaIntravilan_6.setVisible(true);lyr_Numereadministrative_7.setVisible(true);lyr_LimitaUAT_8.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Cladiricucadastru_1,lyr_Cladirifaracadastru_2,lyr_Terenfaracadastru_3,lyr_Terenuricucadastru_4,lyr_Strazi_5,lyr_LimitaIntravilan_6,lyr_Numereadministrative_7,lyr_LimitaUAT_8];
lyr_Cladiricucadastru_1.set('fieldAliases', {'Numar': 'Numar', 'Destinatie': 'Destinatie', 'Suprafata': 'Suprafata', 'Material': 'Material', 'Etaj': 'Etaj', 'Mansarda': 'Mansarda', 'Subsol': 'Subsol', 'Utilitati': 'Utilitati', 'AnConstr': 'AnConstr', 'LABEL': 'LABEL', });
lyr_Cladirifaracadastru_2.set('fieldAliases', {'NrCladire': 'NrCladire', 'TipCladire': 'TipCladire', 'Suprafata': 'Suprafata', 'Material': 'Material', 'Etaj': 'Etaj', 'Mansarda': 'Mansarda', 'Subsol': 'Subsol', 'Utilitati': 'Utilitati', 'AnConstr': 'AnConstr', });
lyr_Terenfaracadastru_3.set('fieldAliases', {'Nrtitlu': 'Nrtitlu', 'NrAdm': 'NrAdm', 'Proprietar': 'Proprietar', 'Strada': 'Strada', 'Sat': 'Sat', 'SuprTotal': 'SuprTotal', 'CatFol': 'CatFol', 'TitluProp': 'TitluProp', 'AlteActe': 'AlteActe', 'TipPropr': 'TipPropr', 'Impozit': 'Impozit', 'Suma': 'Suma', 'Zona': 'Zona', 'Verificare': 'Verificare', });
lyr_Terenuricucadastru_4.set('fieldAliases', {'NrAdm': 'NrAdm', 'Proprietar': 'Proprietar', 'Strada': 'Strada', 'Sat': 'Sat', 'SuprTotal': 'SuprTotal', 'CatFol': 'CatFol', 'AlteActe': 'AlteActe', 'LABEL': 'LABEL', 'TipPropr': 'TipPropr', 'Localizare': 'Localizare', 'Impozit': 'Impozit', 'Suma': 'Suma', 'Zona': 'Zona', 'Verificare': 'Verificare', });
lyr_Strazi_5.set('fieldAliases', {'Eticheta': 'Eticheta', });
lyr_LimitaIntravilan_6.set('fieldAliases', {'LABEL': 'LABEL', });
lyr_Numereadministrative_7.set('fieldAliases', {'Nr_Adm': 'Nr_Adm', 'Eticheta': 'Eticheta', 'NrAdmSufix': 'NrAdmSufix', });
lyr_LimitaUAT_8.set('fieldAliases', {'WORKSPACE_': 'WORKSPACE_', 'ADMIN_UNIT': 'ADMIN_UNIT', 'NAME': 'NAME', 'LAST_UPDAT': 'LAST_UPDAT', 'AREA_VALUE': 'AREA_VALUE', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_Cladiricucadastru_1.set('fieldImages', {'Numar': 'TextEdit', 'Destinatie': 'TextEdit', 'Suprafata': 'Range', 'Material': 'TextEdit', 'Etaj': 'TextEdit', 'Mansarda': 'TextEdit', 'Subsol': 'TextEdit', 'Utilitati': 'TextEdit', 'AnConstr': 'TextEdit', 'LABEL': 'TextEdit', });
lyr_Cladirifaracadastru_2.set('fieldImages', {'NrCladire': 'TextEdit', 'TipCladire': 'TextEdit', 'Suprafata': 'Range', 'Material': 'TextEdit', 'Etaj': 'TextEdit', 'Mansarda': 'TextEdit', 'Subsol': 'TextEdit', 'Utilitati': 'TextEdit', 'AnConstr': 'TextEdit', });
lyr_Terenfaracadastru_3.set('fieldImages', {'Nrtitlu': 'TextEdit', 'NrAdm': 'TextEdit', 'Proprietar': 'TextEdit', 'Strada': 'TextEdit', 'Sat': 'TextEdit', 'SuprTotal': 'Range', 'CatFol': 'TextEdit', 'TitluProp': 'TextEdit', 'AlteActe': 'TextEdit', 'TipPropr': 'TextEdit', 'Impozit': 'TextEdit', 'Suma': 'TextEdit', 'Zona': 'TextEdit', 'Verificare': 'TextEdit', });
lyr_Terenuricucadastru_4.set('fieldImages', {'NrAdm': 'TextEdit', 'Proprietar': 'TextEdit', 'Strada': 'TextEdit', 'Sat': 'TextEdit', 'SuprTotal': 'Range', 'CatFol': 'TextEdit', 'AlteActe': 'TextEdit', 'LABEL': 'TextEdit', 'TipPropr': 'TextEdit', 'Localizare': 'TextEdit', 'Impozit': 'TextEdit', 'Suma': 'TextEdit', 'Zona': 'TextEdit', 'Verificare': 'TextEdit', });
lyr_Strazi_5.set('fieldImages', {'Eticheta': 'TextEdit', });
lyr_LimitaIntravilan_6.set('fieldImages', {'LABEL': 'TextEdit', });
lyr_Numereadministrative_7.set('fieldImages', {'Nr_Adm': 'TextEdit', 'Eticheta': 'TextEdit', 'NrAdmSufix': 'TextEdit', });
lyr_LimitaUAT_8.set('fieldImages', {'WORKSPACE_': 'TextEdit', 'ADMIN_UNIT': 'TextEdit', 'NAME': 'TextEdit', 'LAST_UPDAT': 'DateTime', 'AREA_VALUE': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', });
lyr_Cladiricucadastru_1.set('fieldLabels', {'Numar': 'no label', 'Destinatie': 'no label', 'Suprafata': 'no label', 'Material': 'no label', 'Etaj': 'no label', 'Mansarda': 'no label', 'Subsol': 'no label', 'Utilitati': 'no label', 'AnConstr': 'no label', 'LABEL': 'no label', });
lyr_Cladirifaracadastru_2.set('fieldLabels', {'NrCladire': 'no label', 'TipCladire': 'no label', 'Suprafata': 'no label', 'Material': 'no label', 'Etaj': 'no label', 'Mansarda': 'no label', 'Subsol': 'no label', 'Utilitati': 'no label', 'AnConstr': 'no label', });
lyr_Terenfaracadastru_3.set('fieldLabels', {'Nrtitlu': 'no label', 'NrAdm': 'no label', 'Proprietar': 'no label', 'Strada': 'no label', 'Sat': 'no label', 'SuprTotal': 'no label', 'CatFol': 'no label', 'TitluProp': 'no label', 'AlteActe': 'no label', 'TipPropr': 'no label', 'Impozit': 'no label', 'Suma': 'no label', 'Zona': 'no label', 'Verificare': 'no label', });
lyr_Terenuricucadastru_4.set('fieldLabels', {'NrAdm': 'no label', 'Proprietar': 'no label', 'Strada': 'no label', 'Sat': 'no label', 'SuprTotal': 'no label', 'CatFol': 'no label', 'AlteActe': 'no label', 'LABEL': 'no label', 'TipPropr': 'no label', 'Localizare': 'no label', 'Impozit': 'no label', 'Suma': 'no label', 'Zona': 'no label', 'Verificare': 'no label', });
lyr_Strazi_5.set('fieldLabels', {'Eticheta': 'no label', });
lyr_LimitaIntravilan_6.set('fieldLabels', {'LABEL': 'no label', });
lyr_Numereadministrative_7.set('fieldLabels', {'Nr_Adm': 'no label', 'Eticheta': 'no label', 'NrAdmSufix': 'no label', });
lyr_LimitaUAT_8.set('fieldLabels', {'WORKSPACE_': 'no label', 'ADMIN_UNIT': 'no label', 'NAME': 'no label', 'LAST_UPDAT': 'no label', 'AREA_VALUE': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LEN': 'no label', });
lyr_LimitaUAT_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});