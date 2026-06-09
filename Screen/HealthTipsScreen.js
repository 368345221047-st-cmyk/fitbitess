import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { styles } from '../Styles/Appstyles';

export default function TipsScreen({ navigation }) {
  const tipsData = [
    { id: '1', icon: '🥑', title: 'กินไขมันดีช่วยลดไขมันเลว', desc: 'เลือกกิน อะโวคาโด, น้ำมันมะกอก และถั่วเปลือกแข็ง เพื่อช่วยกระตุ้นการเผาผลาญและบำรุงสมอง' },
    { id: '2', icon: '⏱️', title: 'Intermittent Fasting (IF)', desc: 'การจำกัดเวลาทานอาหาร เช่น สูตร 16/8 ช่วยให้ร่างกายดึงไขมันสะสมออกมาใช้ได้ดียิ่งขึ้น' },
    { id: '3', icon: '😴', title: 'นอนหลับโกรธฮอร์โมนหลั่ง', desc: 'ควรนอนหลับให้สนิทก่อนเที่ยงคืนและให้ครบ 7-8 ชั่วโมง เพื่อการซ่อมแซมกล้ามเนื้อที่มีประสิทธิภาพ' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.appTitleCenter}>Health Tips 💡</Text>
        <Text style={{ fontSize: 15, color: '#A07663', textAlign: 'center', marginBottom: 14, fontWeight: '700' }}>
          เคล็ดลับการดูแลหุ่นและโภชนาการที่ถูกต้องรายวัน
        </Text>

        <Text style={styles.sectionHeaderTitle}>บทความแนะนำสำหรับคุณ</Text>
        
        {tipsData.map((tip) => (
          <View key={tip.id} style={styles.cardContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Text style={{ fontSize: 24, marginRight: 10 }}>{tip.icon}</Text>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#85586F', flex: 1 }}>{tip.title}</Text>
            </View>
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#2D2424', lineHeight: 22 }}>
              {tip.desc}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}