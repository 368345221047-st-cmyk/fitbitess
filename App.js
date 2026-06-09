import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text, StatusBar } from 'react-native'; 

import Homescreen from './Screen/Homescreen';
import CalculatorScreen from './Screen/CalculatorScreen';
import FoodScreen from './Screen/FoodScreen'; 
import HealthTipsScreen from './Screen/HealthTipsScreen';
import ProfileScreen from './Screen/ProfileScreen';
import AboutScreen from './Screen/AboutScreen';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// 🗺️ ระบบแท็บนำทางด้านล่าง (สลับมาใช้ธีมหรูหรา สว่าง สบายตา)
function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, 
        tabBarIcon: ({ focused }) => {
          let emoji = '🏠';
          if (route.name === 'Homescreen') emoji = '🏠';
          else if (route.name === 'CalculatorScreen') emoji = '📊';
          else if (route.name === 'FoodScreen') emoji = '🍽️'; 
          return <Text style={{ fontSize: focused ? 20 : 16 }}>{emoji}</Text>;
        },
        // ✨ [แก้ไข]: สีของไอคอนและข้อความตอนที่ "กดเลือก" (สีทองโรสโกลด์หรูหรา)
        tabBarActiveTintColor: '#85586F',
        
        // 🔘 [แก้ไข]: สีของไอคอนและข้อความตอนที่ "ไม่ได้เลือก" (สีเทาน้ำตาลนุ่มตา)
        tabBarInactiveTintColor: '#A07663',
        
        // 🎨 [แก้ไข]: เปลี่ยนสีพื้นหลังแถบด้านล่างเป็นสีขาวสะอาด ตัดเส้นขอบครีมบางๆ สวยแพง
        tabBarStyle: { 
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F5EDE6',
          height: 90, 
          paddingBottom: 8, 
          paddingTop: 6 
        },
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
      })}
    >
      <Tab.Screen name="Homescreen" component={Homescreen} options={{ tabBarLabel: 'หน้าหลัก' }} />
      <Tab.Screen name="CalculatorScreen" component={CalculatorScreen} options={{ tabBarLabel: 'คำนวณค่า' }} />
      <Tab.Screen name="FoodScreen" component={FoodScreen} options={{ tabBarLabel: 'เมนูอาหาร' }} />
    </Tab.Navigator>
  );
}

// 🗺️ เมนู 3 ขีดด้านข้าง และการตั้งค่าสีแถบ Header ด้านบนสุดของแอป
export default function App() {
  return (
    <NavigationContainer>
      {/* 📱 [แก้ไข]: วางStatusBar ไว้ตรงนี้ เพื่อบังคับให้ไอคอนเวลาและแบตเตอรี่เป็นสีเข้ม ชัดเจนบนพื้นหลังครีม */}
      <StatusBar barStyle="dark-content" backgroundColor="#FDFBF7" />

      <Drawer.Navigator
        initialRouteName="HomeTabs"
        screenOptions={{
          // 🏛️ [แก้ไข]: เปลี่ยนสีแถบ Header ด้านบนสุด (แถบหัวข้อ) ให้เป็นสีครีมสว่าง Alabaster นวลตา ไม่มืดดำ
          headerStyle: { 
            backgroundColor: '#FDFBF7',
            elevation: 0, // ลบเงาหนาๆ ใต้แถบออกให้ดูคลีนลักชัวรี
            shadowOpacity: 0, // สั่งลบเงาสำหรับฝั่ง iOS
            borderBottomWidth: 1,
            borderBottomColor: '#F5EDE6', // ตัดเส้นขอบล่างแถบด้วยสีครีมซอฟต์
          },
          // 🔤 [แก้ไข]: ตัวหนังสือบนแถบด้านบนสุด และไอคอน 3 ขีด สลับเป็นสีน้ำตาลช็อกโกแลตเข้ม คมชัดลึก
          headerTintColor: '#2D2424',
          headerTitleStyle: { fontWeight: '900', fontSize: 17 },
          
          // 👑 [แก้ไข]: ปรับแต่งสีสันภายในเมนูสไลด์ด้านข้าง (Drawer) ให้เข้าเซ็ตกัน
          drawerActiveTintColor: '#85586F', // เมนูที่กดเลือกเป็นสีทองโรสโกลด์
          drawerActiveBackgroundColor: '#F5EDE6', // พื้นหลังไฮไลต์เมนูที่เลือก
          drawerInactiveTintColor: '#4A3F35', // เมนูที่ไม่ได้เลือกเป็นสีน้ำตาลนุ่ม
          drawerStyle: {
            backgroundColor: '#FDFBF7', // พื้นหลังแผงเมนูด้านข้างเป็นสีครีมสว่าง
          },
          drawerLabelStyle: { fontWeight: '700', fontSize: 15 },
        }}
      >
        <Drawer.Screen name="HomeTabs" component={BottomTabNavigator} options={{ title: 'FitBites', drawerLabel: '🏠 หน้าหลัก' }} />
        <Drawer.Screen name="HealthTipsScreen" component={HealthTipsScreen} options={{ title: 'เคล็ดลับสุขภาพ', drawerLabel: '💡 เคล็ดลับสุขภาพ' }} />
        <Drawer.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: 'โปรไฟล์ส่วนตัว', drawerLabel: '👤 โปรไฟล์ส่วนตัว' }} />
        <Drawer.Screen name="AboutScreen" component={AboutScreen} options={{ title: 'สมาชิกผู้จัดทำแอป', drawerLabel: '👩‍👩‍👧 สมาชิกผู้จัดทำแอป' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}