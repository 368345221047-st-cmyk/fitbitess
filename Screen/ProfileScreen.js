import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { styles } from '../Styles/Appstyles';

export default function ProfileScreen({ navigation }) {
  const [bmi, setBmi] = useState(22.5);
  const [bmr, setBmr] = useState(1500);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      try {
        const savedBmi = await AsyncStorage.getItem('@user_bmi');
        const savedBmr = await AsyncStorage.getItem('@user_bmr');
        if (savedBmi) setBmi(parseFloat(savedBmi));
        if (savedBmr) setBmr(parseInt(savedBmr));
      } catch (e) {
        console.log('Load Profile Error:', e);
      }
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.appTitleCenter}>My Profile 👤</Text>

        <View style={[styles.cardContainer, { alignItems: 'center', paddingVertical: 24 }]}>
          <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: '#E0A96D', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 40, color: '#FFFFFF' }}>🏋️</Text>
          </View>
          <Text style={{ fontSize: 22, fontWeight: '900', color: '#2D2424' }}>FitBites User #001</Text>
          <Text style={{ fontSize: 14, color: '#85586F', fontWeight: '800', marginTop: 4 }}>ระดับสมาชิก: ทั่วไป</Text>
        </View>

        <Text style={styles.sectionHeaderTitle}>📊 สรุปผลลัพธ์ร่างกายปัจจุบัน</Text>
        <View style={[styles.flexRowBetween, { marginHorizontal: -4 }]}>
          <View style={styles.halfCard}>
            <Text style={styles.halfCardTitle}>สถิติ BMI ล่าสุด</Text>
            <Text style={styles.halfCardValue}>{bmi}</Text>
          </View>
          <View style={styles.halfCard}>
            <Text style={styles.halfCardTitle}>เป้าหมายพลังงาน</Text>
            <Text style={[styles.halfCardValue, { color: '#85586F' }]}>{bmr}</Text>
            <Text style={{ fontSize: 12, color: '#2D2424', fontWeight: '700' }}>kcal / วัน</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, { marginTop: 24, backgroundColor: '#6E5745' }]}
          onPress={async () => {
            await AsyncStorage.clear();
            setBmi(22.5);
            setBmr(1500);
          }}
        >
          <Text style={[styles.primaryBtnText, { color: '#FFFFFF' }]}>🔄 รีเซ็ตข้อมูลร่างกายใหม่</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}