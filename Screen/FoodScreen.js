import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { styles } from '../Styles/Appstyles';

export default function FoodScreen({ navigation }) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [foodCategory, setFoodCategory] = useState('Chicken'); 

  const fetchFoodByBmiCategory = (category) => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.meals && Array.isArray(data.meals)) {
          const cleanedMeals = data.meals.slice(0, 5).map(item => ({
            idMeal: String(item.idMeal),
            strMeal: String(item.strMeal),
            strMealThumb: String(item.strMealThumb)
          }));
          setMeals(cleanedMeals);
        } else {
          setMeals([]);
        }
      })
      .catch((err) => {
        console.log('Food API Error:', err);
        setMeals([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      try {
        const savedBmi = await AsyncStorage.getItem('@user_bmi');
        const currentBmi = savedBmi ? parseFloat(savedBmi) : 22.5;

        let currentCategory = 'Chicken';
        if (currentBmi < 18.5) {
          currentCategory = 'Beef';      
        } else if (currentBmi < 25) {
          currentCategory = 'Chicken';   
        } else {
          currentCategory = 'Seafood';   
        }

        setFoodCategory(currentCategory);
        fetchFoodByBmiCategory(currentCategory);
      } catch (e) {
        console.log('Load Food Error:', e);
      }
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FDFBF7' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.appTitleCenter}>FitBites Menu</Text>
        
        <Text style={{ fontSize: 15, color: '#A07663', textAlign: 'center', marginBottom: 14, fontWeight: '700' }}>
          คลังเมนูแนะนำจากฐานข้อมูลสากลตามสเปกร่างกายของคุณ
        </Text>

        <View style={[styles.cardContainer, { backgroundColor: '#FFFFFF', alignItems: 'center', paddingVertical: 14 }]}>
          <Text style={{ fontSize: 16, fontWeight: '900', color: '#85586F' }}>
            🎯 เมนูสำหรับกลุ่มเป้าหมาย BMI ปัจจุบัน: หมวด {foodCategory}
          </Text>
        </View>

        <Text style={styles.sectionHeaderTitle}>🍲 รายการแนะนำสดจาก Live API ({foodCategory})</Text>

        <View style={{ marginBottom: 30 }}>
          {loading ? (
            <ActivityIndicator color="#E0A96D" style={{ marginTop: 20 }} />
          ) : (
            meals.length > 0 ? (
              meals.map((item, index) => (
                <View key={item.idMeal} style={[styles.cardContainer, { flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 12 }]}>
                  <Image 
                    source={{ uri: item.strMealThumb }} 
                    style={{ width: 80, height: 80, borderRadius: 12, marginRight: 16, borderWidth: 1, borderColor: '#E0A96D' }} 
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '900', color: '#85586F' }}>แนะนำอันดับที่ {index + 1}</Text>
                    
                    <Text style={styles.foodMealName} numberOfLines={1}>
                      {item.strMeal}
                    </Text>
                    
                    <Text style={{ fontSize: 13, color: '#A07663', marginTop: 6, fontWeight: '700' }}>ID เมนู: #{item.idMeal}</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={{ textAlign: 'center', color: '#2D2424', marginTop: 20, fontWeight: '800', fontSize: 16 }}>ไม่พบข้อมูลเมนูอาหารในขณะนี้</Text>
            )
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}