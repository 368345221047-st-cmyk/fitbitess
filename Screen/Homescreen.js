import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { styles } from '../Styles/Appstyles'; 

export default function Homescreen({ navigation }) {
  const [bmi, setBmi] = useState(22.5);
  const [bmr, setBmr] = useState(1500); 
  const [statusText, setStatusText] = useState('น้ำหนักปกติ (สุขภาพดี)');
  const [waterIntake, setWaterIntake] = useState(0);
  const [consumedCalories, setConsumedCalories] = useState('1250');

  const [workoutTitle, setWorkoutTitle] = useState('🏃 รูทีนฟิตแอนด์เฟิร์ม');
  const [workoutList, setWorkoutList] = useState([]);
  const [loadingWorkout, setLoadingWorkout] = useState(false);

  const progressPercent = Math.min(Math.round(((parseFloat(consumedCalories) || 0) / bmr) * 100), 100);

  const fetchLiveWorkoutAPI = (equipmentId) => {
    setLoadingWorkout(true);
    fetch(`https://wger.de/api/v2/exercise/?equipment=${equipmentId}&language=2&limit=3`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.results && data.results.length > 0) {
          const apiExercises = data.results.map((item) => {
            const exerciseName = item.name && typeof item.name === 'string' ? item.name : 'Cardio & Strength Training';
            return `◽ ท่า ${exerciseName} (3 เซ็ต x 12 ครั้ง)`;
          });
          setWorkoutList(apiExercises);
        } else {
          getFallbackWorkout(equipmentId);
        }
      })
      .catch(() => getFallbackWorkout(equipmentId))
      .finally(() => setLoadingWorkout(false));
  };

  const getFallbackWorkout = (id) => {
    if (id === 1) {
      setWorkoutList(['◽ ท่า Barbell Bench Press (3 เซ็ต)', '◽ ท่า Barbell Squat (3 เซ็ต)', '◽ ท่า Barbell Bicep Curl (3 เซ็ต)']);
    } else if (id === 3) {
      setWorkoutList(['◽ ท่า Dumbbell Shoulder Press (3 เซ็ต)', '◽ ท่า Dumbbell Lateral Raise (3 เซ็ต)', '◽ ท่า Dumbbell Tricep Extension (3 เซ็ต)']);
    } else {
      setWorkoutList(['◽ ท่า Bodyweight Squat (3 เซ็ต)', '◽ ท่า Standard Push up (3 เซ็ต)', '◽ ท่า Plank Hold (3 เซ็ต)']);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      try {
        const savedBmi = await AsyncStorage.getItem('@user_bmi');
        const savedBmr = await AsyncStorage.getItem('@user_bmr');

        const currentBmi = savedBmi ? parseFloat(savedBmi) : 22.5;
        const currentBmr = savedBmr ? parseInt(savedBmr) : 1500;

        setBmi(currentBmi);
        setBmr(currentBmr);

        let equipmentId = 7; 
        let titleText = '🏃 รูทีนฟิตแอนด์เฟิร์ม (เหมาะสำหรับคนหุ่นสมส่วน)';

        if (currentBmi < 18.5) {
          setStatusText('น้ำหนักต่ำกว่าเกณฑ์');
          equipmentId = 1; 
          titleText = '💪 รูทีนเพิ่มมวลกล้ามเนื้อ (Barbell)';
        } else if (currentBmi < 25) {
          setStatusText('น้ำหนักปกติ (สุขภาพดี)');
          equipmentId = 7; 
          titleText = '🏃 รูทีนฟิตแอนด์เฟิร์ม (Bodyweight)';
        } else {
          setStatusText('โรคอ้วน (ควรควบคุมอาหาร)');
          equipmentId = 3; 
          titleText = '🛡️ รูทีนปลอดภัย เซฟข้อต่อและเข่า (Dumbbell)';
        }

        setWorkoutTitle(titleText);
        fetchLiveWorkoutAPI(equipmentId); 
      } catch (e) {
        console.log('Load error:', e);
      }
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.appTitleCenter}>FitBites</Text>

        <View style={styles.cardContainer}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: '#2D2424' }}>💡 สัดส่วนพลังงานรายวัน</Text>
          <View style={styles.mealRatioRow}>
            {/* ปรับสีพื้นแบดจ์ให้อ่อนหวานสไตล์พรีเมียม และอักษรน้ำตาลเข้ม */}
            <View style={[styles.mealBadge, { backgroundColor: '#F5EDE6' }]}><Text style={[styles.mealBadgeText, {color: '#85586F'}]}>🥞 เช้า 40%</Text></View>
            <View style={[styles.mealBadge, { backgroundColor: '#EBF4F6' }]}><Text style={[styles.mealBadgeText, {color: '#5E8B7F'}]}>☀️ เที่ยง 35%</Text></View>
            <View style={[styles.mealBadge, { backgroundColor: '#F9F3EE' }]}><Text style={[styles.mealBadgeText, {color: '#A07663'}]}>🌙 เย็น 25%</Text></View>
          </View>
        </View>

        <Text style={styles.sectionHeaderTitle}>📊 สถิติติดตามวันนี้</Text>

        <View style={styles.cardContainer}>
          <View style={styles.bmrHeader}>
            <Text style={{ fontSize: 16 }}>🔥</Text>
            <Text style={styles.bmrTitle}>พลังงานที่กินไปวันนี้</Text>
          </View>
          
          <View style={styles.bmrValueRow}>
            <TextInput
              style={{ fontSize: 32, fontWeight: 'bold', color: '#85586F', borderBottomWidth: 1, borderBottomColor: '#E0A96D', paddingHorizontal: 6, marginRight: 8, minWidth: 100, textAlign: 'center' }}
              keyboardType="numeric"
              value={consumedCalories}
              onChangeText={setConsumedCalories}
            />
            <Text style={styles.bmrSubValue}>/ {bmr} kcal</Text>
          </View>

          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
          <Text style={styles.bmrFooterText}>กินไปแล้ว {progressPercent}% ของเป้าหมาย BMR ของคุณ</Text>
        </View>

        <View style={[styles.flexRowBetween, { marginHorizontal: -4, marginBottom: 16 }]}>
          <TouchableOpacity style={styles.halfCard} onPress={() => setWaterIntake(prev => prev + 250)}>
            <Text style={styles.halfCardTitle}>💧 การดื่มน้ำ (+250ml)</Text>
            <Text style={styles.halfCardValue}>{waterIntake} ml</Text>
            <Text style={styles.halfCardSub}>เป้าหมาย: 2000 ml</Text>
          </TouchableOpacity>

          <View style={styles.halfCard}>
            <Text style={styles.halfCardTitle}>⚖️ ค่า BMI ปัจจุบัน</Text>
            <Text style={styles.halfCardValue}>{bmi}</Text>
            <Text style={styles.halfCardSub}>{statusText}</Text>
          </View>
        </View>

        <Text style={styles.sectionHeaderTitle}>🏋️ ตารางออกกำลังกายแนะนำเฉพาะคุณ (Live API)</Text>
        <View style={[styles.cardContainer, { marginBottom: 20 }]}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: '#85586F', marginBottom: 12 }}>{workoutTitle}</Text>
          {loadingWorkout ? (
            <ActivityIndicator color="#E0A96D" />
          ) : (
            workoutList.map((exercise, index) => (
              <Text key={index} style={{ fontSize: 15, color: '#4A3F35', marginVertical: 6, fontWeight: '700' }}>{exercise}</Text>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}