let screenWidth = 800;
let screenHeight = 400;
let border = 30;
let graphWidth = screenWidth - 2*border;
let graphHeight = screenHeight - 2*border;
let lineWidth = graphWidth*0.8;
let lineHeight = graphHeight*0.8;
let lineThickness = 8
import {colorSelections, drawWhenVisible} from './Definitions/Base.js';

const x0   = border + graphWidth / 2 - lineWidth / 2 +lineThickness      // left axis (t = 0)
const yTop = border + (graphHeight - lineHeight) / 2        // 5 V
const yBot = yTop + lineHeight                              // 0 V
const threshold = yTop + lineHeight / 2                     // 2.5 V
const T_MAX = 1   // seconds shown on the x axis
const V_MAX = 5    // volts at the top of the graph

function GetSignal(t){
    let keys = [0.8,1.0,3.6,3.8,4.1,4.5,2,1.2,0.6,0.9]
    let baseLeft = keys[Math.floor(t*(keys.length-1)*0.99)];
    let baseRight = keys[Math.ceil(t*(keys.length-1)*0.99)];
    let mixer = t*(keys.length-1)*0.99-Math.floor(t*(keys.length-1)*0.99)
    let base = baseLeft * (1-mixer) + baseRight * mixer;
    let jitter = Math.sin(t*30)*0.3+Math.cos(t*30)*0.1+Math.cos(t*100)*0.05+Math.cos(t*200)*0.03;
    return base+jitter;
}
//================================= line plotting made by Claude =======================
function sampleSignal(fn, tMax = T_MAX, vMax = V_MAX, samples = 400) {
  const pts = []
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * tMax
    const v = Math.min(vMax, Math.max(0, fn(t)))       
    pts.push([
      x0 + (t / tMax) * (lineWidth-lineThickness),
      yBot - (v / vMax) * lineHeight
    ])
  }
  return pts
}
function flush(seg, above, draw) {
  draw.polyline(seg).fill('none').stroke({
    color: above ? colorSelections["blue"].dark : colorSelections["blue"].light ,
    width: 5, linecap: 'round', linejoin: 'round'
  })
}
function drawSignal(pts, draw) {
  let seg = [pts[0]]
  let above = pts[0][1] < threshold
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i]
    const nowAbove = p[1] < threshold
    if (nowAbove !== above) {
      const [x0, y0] = pts[i - 1]
      const t = (threshold - y0) / (p[1] - y0)
      const cross = [x0 + (p[0] - x0) * t, threshold]
      seg.push(cross)
      flush(seg, above, draw) 
      seg = [cross]
      above = nowAbove
    }
    seg.push(p)
  }
  flush(seg, above, draw)
}
function addTickLabel(str, y, display) {
    
    const tickFontSize = 28;
    const labelX = x0 - lineThickness*2 - 22; 
    display.text(str)
        .font({ fill: colorSelections["blue"].dark, family: 'monospace', weight: 700, size: tickFontSize, anchor: 'end' })
        .attr({ 'user-select': 'none' })
        .center(labelX, y)
        
    }
// ================================ end of line plotting made by Claude =======================
function GenerateDisplay(display){
    display.clear();
    // display.rect(graphWidth,graphHeight).dmove(screenWidth/2-graphWidth/2,screenHeight/2-graphHeight/2).fill(colorSelections["blue"].light).radius(border);
     //2.5V line
    display.line(x0, threshold, x0 + lineWidth-lineThickness, threshold)
        .stroke({
            color: colorSelections["blue"].dark,
            width: lineThickness*0.7,
            linecap: 'round',
            dasharray: '0 14'  
        });    
   drawSignal(sampleSignal(GetSignal), display)
    let textGroup = display.text(function(add) {
            add.tspan("Tijd (s) ->");
        });
    let fontSize = 30;
        textGroup.font({ fill: colorSelections["blue"].dark, family: 'monospace', weight: 700, size: fontSize })
        .attr({ 'user-select': 'none' })
        .center(0,0);
    textGroup.dmove(border+graphWidth/2,border + graphHeight);
    let voltageGroup = display.text(function(add) {
            add.tspan("Voltage (V) ->");
        });
        voltageGroup.font({ fill: colorSelections["blue"].dark, family: 'monospace', weight: 700, size: fontSize })
        .attr({ 'user-select': 'none' })
        .center(0,0);
    voltageGroup.dmove(border+graphWidth/2-lineWidth/2-fontSize*2.5,border + graphHeight/2).rotate(-90);
    fontSize = 45;  
    let label0 = display.text(function(add) {
            add.tspan("0");
        });
        label0.font({ fill: colorSelections["blue"].light, family: 'monospace', weight: 700, size: fontSize })
        .attr({ 'user-select': 'none' })
        .center(0,0);
    label0.dmove(border+graphWidth/2+lineWidth/2-lineThickness,border + graphHeight/2+fontSize*2.5/3);
    let label1 = display.text(function(add) {
            add.tspan("1");
        });
        label1.font({ fill: colorSelections["blue"].dark, family: 'monospace', weight: 700, size: fontSize })
        .attr({ 'user-select': 'none' })
        .center(0,0);
    label1.dmove(border+graphWidth/2+lineWidth/2-lineThickness,border + graphHeight/2-fontSize*2.5/3);
    



    addTickLabel("5", yTop,display);
    addTickLabel("2.5", (yTop-yBot)/2+yBot,display);
    addTickLabel("0", yBot - lineThickness / 2,display);
    
    // //graph lines
    display.rect(lineWidth,lineThickness).dmove(border + graphWidth/2-lineWidth/2,border + (graphHeight-lineHeight)/2+lineHeight-lineThickness).fill(colorSelections["blue"].dark).radius(lineThickness/2);
    display.rect(lineThickness,lineHeight).dmove(border + graphWidth/2-lineWidth/2,border + (graphHeight-lineHeight)/2).fill(colorSelections["blue"].dark).radius(lineThickness/2);
    display.dmove(31,-10);
    
}


export function render(el)
{
    if (typeof SVG !== 'function') {
        console.error(" SVG.js library is not loaded. -L");
        return;
    }
    if (!el) {
        console.error("Container element not found. -L");
        return; 
    }
    const draw = SVG().addTo(el).size(screenWidth,screenHeight);
    el.style.userSelect = 'none';
    //draw.rect(screenWidth,screenHeight).fill(colorSelections["blue"].medium).radius(border*2);
    
    let display = draw.group();
    const redraw = () => {GenerateDisplay(display);};
    
    drawWhenVisible(el, redraw);

}