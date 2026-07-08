const crypto = require('crypto');
const https = require('https');

// A list of alternative filenames to try for each component if the primary one fails
const candidates = {
  1: ["Arduino_Uno_-_R3.jpg", "Arduino_Uno.jpg"],
  2: ["NodeMCU_DEVKIT_1.0.jpg", "NodeMCU.jpg"],
  3: ["ESP-WROOM-32_ESP32_ESP-32S_Development_Board.jpg", "ESP32_DevKitC_V4.jpg", "ESP32_Dev_Board.jpg"],
  4: ["Raspberry_Pi_Pico_top.jpg", "Raspberry_Pi_Pico.jpg"],
  5: ["Arduino_Nano_R3_top.jpg", "Arduino_Nano.jpg"],
  6: ["Blue_Pill.jpg", "STM32F103C8T6_Development_Board.jpg"],
  7: ["HC_SR04_Ultrasonic_Module.jpg", "HC-SR04_Ultrasonic_Sensor.jpg", "HC-SR04.jpg"],
  8: ["Dht11_term_and_humidity_sensor.jpg", "DHT11.jpg"],
  9: ["Infrared_obstacle_avoidance_sensor_module.jpg", "Infrared_sensor.jpg", "IR_sensor.jpg"],
  10: ["MQ-2_Gas_Sensor.jpg", "MQ-2.jpg", "Gas_sensor.jpg"],
  11: ["PIR_Motion_Sensor_HC-SR501.jpg", "HC-SR501.jpg", "PIR_sensor.jpg"],
  12: ["MPU-6050_Gyro_Accelerometer.jpg", "MPU-6050.jpg"],
  13: ["RFID-RC522.jpg", "RC522.jpg"],
  14: ["Flame_Sensor_Module.jpg", "Flame_sensor.jpg"],
  15: ["Rain_sensor_board.jpg", "Rain_sensor.jpg"],
  16: ["FC-28_Soil_Moisture_Sensor_Module.jpg", "FC-28.jpg", "Soil_moisture_sensor.jpg"],
  17: ["L298n.jpg", "L298N_Motor_Driver_Module.jpg", "L298N.jpg"],
  18: ["SG90_servo.jpg", "SG90_Micro_Servo_Motor.jpg", "SG90.jpg"],
  19: ["MG995_Servo.jpg", "MG996R_Servo.jpg", "MG996R.jpg"],
  20: ["A4988.jpg", "A4988_Stepper_Motor_Driver.jpg"],
  21: ["Nema_17_Stepper_Motor.jpg", "Nema17.jpg", "Stepper_motor.jpg"],
  22: ["BO_Gear_Motor.jpg", "BO_Motor.jpg", "Gear_motor.jpg"],
  23: ["16x2_character_LCD_with_I2C_backpack.jpg", "HD44780_16x2_LCD.jpg", "LCD1602.jpg"],
  24: ["0.96_inch_OLED_Display_Module.jpg", "SSD1306_OLED.jpg", "OLED_0.96.jpg"],
  25: ["ILI9341_TFT_LCD.jpg", "TFT_LCD_2.8.jpg"],
  26: ["4-Digit_7_Segment_Display.jpg", "TM1637_Display.jpg"],
  27: ["HC-05_Bluetooth_Module.jpg", "HC-05.jpg", "Bluetooth_module.jpg"],
  28: ["ESP-01.jpg", "ESP-01_ESP8266.jpg"],
  29: ["SIM800L_GSM_Module.jpg", "SIM800L.jpg", "GSM_module.jpg"],
  30: ["5V_Relay_Module.jpg", "Relay_module.jpg"],
  31: ["LM2596_Buck_Converter.jpg", "LM2596.jpg"],
  32: ["TP4056_board_P1089956.jpg", "TP4056.jpg", "TP4056_charger.jpg"],
  33: ["Solderless_breadboard.jpg", "Breadboard.jpg"],
  34: ["Jumper_wires.jpg", "Jumper_wire.jpg"],
  35: ["LED_5mm_diffused.jpg", "LED_5mm.jpg", "5mm_LED.jpg"],
  36: ["Axial_resistors.jpg", "Resistors.jpg", "Resistor.jpg"],
  37: ["Electrolytic_capacitors.jpg", "Electrolytic_capacitor.jpg", "Capacitor.jpg"],
  38: ["Tactile_switch_6x6.jpg", "Tactile_button.jpg", "Push_button.jpg"],
  39: ["Active_buzzer_module.jpg", "Buzzer.jpg", "Active_buzzer.jpg"],
  40: ["16MHz_Crystal_Oscillator.jpg", "Crystal_oscillator_16MHz.jpg", "Crystal_oscillator.jpg"],
  41: ["TO-220_Transistor.jpg", "MOSFET_TO-220.jpg", "TO-220.jpg"]
};

function getWikiUrl(filename) {
  const cleanName = filename.replace(/ /g, '_');
  const hash = crypto.createHash('md5').update(cleanName).digest('hex');
  const c1 = hash[0];
  const c2 = hash.substring(0, 2);
  return `https://upload.wikimedia.org/wikipedia/commons/${c1}/${c2}/${cleanName}`;
}

async function checkUrl(url) {
  return new Promise((resolve) => {
    const parsedUrl = new URL(url);
    const options = {
      method: 'HEAD',
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.0.0 Safari/537.36'
      }
    };
    https.request(options, (res) => {
      resolve(res.statusCode === 200);
    }).on('error', () => {
      resolve(false);
    }).end();
  });
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Searching for working Wikimedia Commons image URLs...");
  const results = {};
  
  for (const [id, list] of Object.entries(candidates)) {
    let found = false;
    for (const file of list) {
      const url = getWikiUrl(file);
      await delay(1200); // 1.2s delay to completely avoid 429
      const ok = await checkUrl(url);
      if (ok) {
        console.log(`[FOUND] Component ${id} -> ${url}`);
        results[id] = url;
        found = true;
        break;
      }
    }
    if (!found) {
      // Fallback to high quality generic electronics Unsplash URL if no wikimedia is found
      const fallback = "https://images.unsplash.com/photo-1608962714027-ae9b73c82738?auto=format&fit=crop&w=400&q=80";
      console.log(`[FALLBACK] Component ${id} -> ${fallback}`);
      results[id] = fallback;
    }
  }
  
  console.log("\nCopy-Paste ready catalog images object:");
  console.log(JSON.stringify(results, null, 2));
}

main();
