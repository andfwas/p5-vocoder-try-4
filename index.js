let canvas
let ctx
let osc1
let oscAmp = 0
let waveform = 'sine'
let osc1Frequency = 440
let filter1
let filter1Frequency = 200
let isPlaying = false
let body = document.querySelector('body')
let startButton
let start = 'Start'
let stoppit = 'Stop'
createStartButton()

let mic
let fft

function setup() {
  createCanvas(window.innerWidth, window.innerHeight)
  background(20, 100, 70)
  osc1 = new p5.Oscillator(waveform)
  osc1.freq(osc1Frequency)
  osc1.amp(oscAmp)
  osc1.start()
  filter1 = new p5.HighPass(filter1Frequency)
  filter1.connect()
  osc1.disconnect()
  osc1.connect(filter1)

  mic = new p5.AudioIn();
  mic.start();
  fft = new p5.FFT(0.9, 128)

  // colorMode(HSB)
}

function draw() {
  background(20, 100, 70)
  ctx = document.querySelector('canvas').getContext('2d');
  ctx.font = '2em courier';
  let displayValues = [
    'Oscillator Frequency: ' + osc1.getFreq(),
    'Filter Frequency: ' + filter1Frequency,
    'Filter Type: ',
    'Amp: ' + osc1.getAmp().toFixed(2) + ' (Mouse wheel controls amp level)',
    'Shape: ' + osc1.getType().toUpperCase()
  ]
  let spectrum = fft.analyze()
  for (let i = 0; i < spectrum.length; i++) {
    stroke('rgba(160,160,160,0.2)');
    strokeWeight(8)
    let amp = spectrum[i];
    let y = map(amp, 0, 256, height, 0);
    line(i*15, height, i*15, y*2);
    // fill(i,255,255); //remove stroke(255);
    // rect(i, width-y, i, height - y);
  }
  for (let i = 0; i < displayValues.length; i++) {
    ctx.fillText(displayValues[i], 15, 50*(i+1));
    
  }
}

function windowResized() {
  resizeCanvas(window.innerWidth, window.innerHeight);
}

window.addEventListener('mousemove', (e) => {
  if (isPlaying) {
    console.log(e.x, e.y)
    filter1Frequency = (window.innerHeight - e.y)*16
    filter1.freq(filter1Frequency*2)
    osc1Frequency = (e.x)
    osc1.freq(osc1Frequency)
  }
})

window.addEventListener('wheel', (e) => {
  console.log(e.wheelDelta)
  if (isPlaying) {
    let oscAmp = osc1.getAmp()
    if (e.wheelDelta > 0) {
      if (oscAmp > 0.9) {
        oscAmp = 1
        osc1.amp(1, 0.2)
      } else {
        osc1.amp(oscAmp + 0.03, 0.1)
      }
    } else if (e.wheelDelta < 0) {
      if (oscAmp < 0.1) {
        oscAmp = 0
        osc1.amp(0, 0.2)
      } else {
        osc1.amp(oscAmp - 0.03, 0.1)
      }
    }
  }
})

function createStartButton() {
  startButton = document.createElement('button')
  startButton.innerHTML = start
  body.appendChild(startButton)
  startButton.addEventListener('mousedown', (e) => {
    startButton.innerHTML = isPlaying ? start : stoppit
    if (isPlaying) {
      isPlaying = false
      osc1.amp(0, 0.1)
      console.log('is playing = ' + isPlaying)
    } else if (!isPlaying) {
      isPlaying = true
      oscAmp = 0.5
      osc1.amp(oscAmp, 0.1)
      console.log('is playing = ' + isPlaying)
    }
  })
}

function updateWaveform(form) {
  if (osc1) {
    waveform = form
    console.log(form, waveform)
    osc1.setType(waveform)
  }
}

function updateFilterType(filter) {
  console.log('filter type: ' + filter)
  filter1.setType(filter)
  console.log(filter)
}
