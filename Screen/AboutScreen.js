import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { styles } from '../Styles/Appstyles';

export default function AboutScreen({ navigation }) {
  const teamMembers = [
    { id: 1, name: 'ลลิตา อังกุลดี', studentId: '368345221035', avatar: 'https://url.in.th/NmYGJ' },
    { id: 2, name: 'สุภัสสรา สุขชีพ', studentId: '368345221043', avatar: 'https://url.in.th/CFWGa' },
    { id: 3, name: 'อาริยา มาตรจิตร', studentId: '368345221047', avatar: 'https://url.in.th/ORkIU' },
  ];

  // 🛠️ ฟังก์ชันทางลัดพิเศษดักจับทุกโครงสร้างเนวิเกชัน (แก้บั๊กกดไม่ไป)
  const handleGoBackHome = () => {
    if (navigation && navigation.canGoBack()) {
      navigation.goBack(); // แผน 1: ถ้าเปิดซ้อนแบบ Stack เข้ามา สั่งปิดตัวเองแล้วถอยกลับ
    } else {
      // แผน 2: ถ้าหลุดเฟรม ให้ล้างคิวระบบเนวิเกตแล้วดีดกลับไปหน้าแรกดื้อๆ เลย
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }], 
      });
    }
  };

  return (
    // ✨ [แก้ไข]: เปลี่ยนพื้นหลังแผ่นใหญ่เป็นสีขาวครีม Alabaster สว่างไสว สบายตา
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* หัวข้อใหญ่สีทองอมม่วงโรสโกลด์เข้ม เด่นสง่า */}
        <Text style={styles.appTitleCenter}>เกี่ยวกับเรา กลุ่ม 3</Text>
        
        {/* ✨ [แก้ไข]: เปลี่ยนคำอธิบายเป็นสีน้ำตาลทอง สว่างนวลตาเข้ากับธีมใหม่ */}
        <Text style={{ fontSize: 15, color: '#A07663', textAlign: 'center', marginBottom: 14, fontWeight: '700' }}>
          รายชื่อสมาชิกผู้พัฒนาแอปพลิเคชัน
        </Text>
        
        <Text style={styles.sectionHeaderTitle}>👥 สมาชิกในกลุ่ม</Text>
        
        <View style={{ marginBottom: 10 }}>
          {teamMembers.map((member) => (
            <View key={member.id} style={[styles.cardContainer, { flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 12 }]}>
              {/* ✨ [แก้ไข]: เปลี่ยนสีกรอบอวาตาร์เป็นทองโรสโกลด์หรูหรา */}
              <Image 
                source={{ uri: member.avatar }} 
                style={{ width: 75, height: 75, borderRadius: 37.5, borderWidth: 2, borderColor: '#E0A96D', marginRight: 16 }} 
                resizeMode="cover" 
              />
              <View style={{ flex: 1 }}>
                {/* ✨ [แก้ไข]: ชื่อผู้จัดทำเปลี่ยนเป็นสีน้ำตาลช็อกโกแลตเข้ม ตัวหนา ชัดกริบ 100% */}
                <Text style={{ fontSize: 18, fontWeight: '800', color: '#2D2424' }}>
                  {member.id}. {member.name}
                </Text>
                {/* ✨ [แก้ไข]: รหัสนักศึกษาเปลี่ยนเป็นสีน้ำตาลทองพรีเมียม อ่านง่าย ไม่กลืนพื้นหลัง */}
                <Text style={{ fontSize: 14, color: '#A07663', marginTop: 6, fontWeight: '700' }}>
                  รหัสนักศึกษา: {member.studentId}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* ส่วนข้อมูลวิชา ขยายใหญ่ ตัวหนา สีน้ำตาลเข้มตัดขอบชัดเจน */}
        <Text style={styles.sectionHeaderTitle}>🏫 ข้อมูลรายวิชา</Text>
        <View style={[styles.cardContainer, { paddingVertical: 18 }]}>
          {/* ✨ [แก้ไข]: ตัวหนังสือด้านในปรับเป็นโทนสีน้ำตาลเข้มและสีโรสโกลด์เพื่อความหรูหรา */}
          <Text style={{ fontSize: 16, color: '#2D2424', fontWeight: '700', marginVertical: 4 }}>
            <Text style={{ color: '#85586F', fontWeight: '900' }}>วิชา:</Text> Cross platform Mobile
          </Text>
          <Text style={{ fontSize: 16, color: '#2D2424', fontWeight: '700', marginVertical: 4 }}>
            <Text style={{ color: '#85586F', fontWeight: '900' }}>โครงงาน:</Text> App Fitbites
          </Text>
        </View>

        {/* 🔘 ปุ่มกดกลับสู่หน้าหลักที่ใช้สไตล์โรสโกลด์พรีเมียม ปุ่มสว่างตัวอักษรขาวคลีน */}
        <TouchableOpacity 
          style={[styles.primaryBtn, { marginBottom: 40 }]} 
          onPress={handleGoBackHome}
        >
          <Text style={styles.primaryBtnText}>🏠 กลับสู่หน้าหลัก</Text>
        </TouchableOpacity>
        
      </ScrollView>
    </SafeAreaView>
  );
}