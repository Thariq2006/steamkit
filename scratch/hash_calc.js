const crypto = require('crypto');
const http = require('http');
const https = require('https');

const filenames = {
  1: "Arduino_Uno_-_R3.jpg",
  2: "NodeMCU_DEVKIT_1.0.jpg",
  3: "ESP32_Dev_Board.jpg",
  4: "Raspberry_Pi_Pico_top.jpg",
  5: "Arduino_Nano_R3_top.jpg",
  6: "Blue_Pill.jpg",
  7: "HC_SR04_Ultrasonic_Module.jpg",
  8: "Dht11_term_and_humidity_sensor.jpg",
  9: "Infrared_obstacle_avoidance_sensor_module.jpg",
  10: "MQ-2_Gas_Sensor.jpg",
  11: "PIR_Motion_Sensor_HC-SR501.jpg",
  12: "MPU-6050_Gyro_Accelerometer.jpg",
  13: "RFID-RC522.jpg",
  14: "Flame_Sensor_Module.jpg",
  15: "Rain_sensor_board.jpg",
  16: "FC-28_Soil_Moisture_Sensor_Module.jpg",
  17: "L298n.jpg",
  18: "SG90_servo.jpg",
  19: "MG995_Servo.jpg",
  20: "A4988.jpg",
  21: "Nema_17_Stepper_Motor.jpg",
  22: "BO_Gear_Motor.jpg",
  23: "16x2_character_LCD_with_I2C_backpack.jpg",
  24: "0.96_inch_OLED_Display_Module.jpg",
  25: "ILI9341_TFT_LCD.jpg",
  26: "4-Digit_7_Segment_Display.jpg",
  27: "HC-05_Bluetooth_Module.jpg",
  28: "ESP-01.jpg",
  29: "SIM800L_GSM_Module.jpg",
  30: "5V_Relay_Module.jpg",
  31: "LM2596_Buck_Converter.jpg",
  32: "TP4056_board_P1089956.jpg",
  33: "Solderless_breadboard.jpg",
  34: "Jumper_wires.jpg",
  35: "LED_5mm_diffused.jpg",
  36: "Axial_resistors.jpg",
  37: "Electrolytic_capacitors.jpg",
  38: "Tactile_switch_6x6.jpg",
  39: "Active_buzzer_module.jpg",
  40: "16MHz_Crystal_Oscillator.jpg",
  41: "TO-220_Transistor.jpg"
};

function getWikiUrl(filename) {
  const hash = crypto.createHash('md5').update(filename).digest('hex');
  const c1 = hash[0];
  const c2 = hash.substring(0, 2);
  return `https://upload.wikimedia.org/wikipedia/commons/${c1}/${c2}/${filename}`;
}

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode === 200);
    }).on('error', () => {
      resolve(false);
    });
  });
}

async function main() {
  console.log("Checking URLs...");
  for (const [id, file] of Object.entries(filenames)) {
    const url = getWikiUrl(file);
    const ok = await checkUrl(url);
    console.log(`${id}: ${file} -> ${ok ? "OK" : "FAILED"} (${url})`);
  }
}

main();
