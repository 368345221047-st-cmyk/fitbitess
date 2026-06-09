import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { styles } from '../Styles/Appstyles';

export default function CalculatorScreen({ navigation }) {
  const [weight, setWeight] = useState('65');
  const [height, setHeight] = useState('170');
  const [age, setAge] = useState('26'); 
  
  const [bmi, setBmi] = useState(22.5);
  const [bmr, setBmr] = useState(1500);
  const [loading, setLoading] = useState(false);
  const [apiMeals, setApiMeals] = useState([]);

  const calculateMealCalories = (totalBmr) => {
    return {
      breakfast: Math.round(totalBmr * 0.40),
      lunch: Math.round(totalBmr * 0.35),
      dinner: Math.round(totalBmr * 0.25),
    };
  };

  const executeCalculation = () => {
    const w = parseFloat(weight) || 0;
    const h = parseFloat(height) || 1;
    const a = parseInt(age) || 0;

    const bmrCalc = Math.round(66 + (13.7 * w) + (5 * h) - (6.8 * a));
    const bmiCalc = (w / ((h / 100) * (h / 100))).toFixed(1);

    const parsedBmi = parseFloat(bmiCalc);
    setBmi(parsedBmi);
    setBmr(bmrCalc);
    
    fetchLiveMeals(bmrCalc, parsedBmi);
  };

  const fetchLiveMeals = (currentBmr, currentBmi) => {
    setLoading(true);
    let apiCategory = 'Seafood';
    if (currentBmi < 18.5) apiCategory = 'Beef';
    else if (currentBmi < 25) apiCategory = 'Chicken';

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${apiCategory}`)
      .then(res => res.json())
      .then(async (data) => {
        if (data && data.meals && Array.isArray(data.meals)) {
          const mealCalories = calculateMealCalories(currentBmr);
          const rawMeals = data.meals.slice(0, 3);
          
          const titles = ['🥞 มื้อเช้า (40%)', '☀️ มื้อกลางวัน (35%)', '🌙 มื้อเย็น (25%)'];
          const calculatedCals = [mealCalories.breakfast, mealCalories.lunch, mealCalories.dinner];

          const mappedMeals = rawMeals.map((meal, index) => ({
            id: String(meal.idMeal),
            title: String(titles[index]),
            name: meal.strMeal ? String(meal.strMeal) : 'Healthy Diet Menu',
            calories: `${calculatedCals[index]} kcal`
          }));

          setApiMeals(mappedMeals);
          await AsyncStorage.setItem('@user_bmi', currentBmi.toString());
          await AsyncStorage.setItem('@user_bmr', currentBmr.toString());
        }
      })
      .catch(err => {
        setApiMeals([
          { id: '1', title: '🥞 มื้อเช้า (40%)', name: 'Egg and Toast Clean Set', calories: '600 kcal' },
          { id: '2', title: '☀️ มื้อกลางวัน (35%)', name: 'Healthy Rice Salad', calories: '525 kcal' },
          { id: '3', title: '🌙 มื้อเย็น (25%)', name: 'Steamed Fish Menu', calories: '375 kcal' }
        ]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLiveMeals(bmr, bmi);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.appTitleCenter}>Body Metrics ⚡</Text>

        <View style={styles.cardContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Weight (kg):</Text>
            <TextInput style={styles.inputBox} keyboardType="numeric" value={weight} onChangeText={setWeight} />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Height (cm):</Text>
            <TextInput style={styles.inputBox} keyboardType="numeric" value={height} onChangeText={setHeight} />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Age (years):</Text>
            <TextInput style={styles.inputBox} keyboardType="numeric" value={age} onChangeText={setAge} />
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={executeCalculation}>
            <Text style={styles.primaryBtnText}>⚡ คำนวณค่าสุขภาพ</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeaderTitle}>📋 ผลการประเมินร่างกาย</Text>
        <View style={styles.cardContainer}>
          {/* ปรับเป็นสีน้ำตาลเข้ม คมชัดลึกบนพื้นขาวครีม */}
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#2D2424' }}>• ดัชนีมวลกาย (BMI): {bmi}</Text>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#2D2424', marginTop: 8 }}>• พลังงานเป้าหมาย BMR: {bmr} kcal/วัน</Text>
        </View>

        <Text style={styles.sectionHeaderTitle}>🍲 รายการเมนูแนะนำดึงตรงจาก Live API:</Text>
        <View style={[styles.cardContainer, { marginBottom: 30 }]}>
          {loading ? (
            <ActivityIndicator color="#E0A96D" />
          ) : (
            apiMeals.map((meal) => (
              <View key={meal.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F5EDE6' }}>
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={styles.foodMealTitle}>{meal.title}</Text>
                  <Text style={styles.foodMealName} numberOfLines={1}>
                    {meal.name}
                  </Text>
                </View>
                <Text style={styles.foodCalories}>{meal.calories}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}