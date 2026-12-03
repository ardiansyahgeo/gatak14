var size = 0;
var placement = 'point';
function categories__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                switch(value.toString()) {case 'Tidak Ada':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(238,230,81,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    var value = feature.get("NAMOBJ");
    var labelText = "";
    size = 0;
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 8;
    var offsetY = 3;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
var style = categories__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement);

    return style;
};
