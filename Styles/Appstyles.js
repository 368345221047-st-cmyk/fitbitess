import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  // 📱 โครงสร้างหลัก (Luxury Cream Layout)
  container: {
    flex: 1,
    backgroundColor: '#FDFBF7', // สีขาวครีมนวล สว่างและสบายตาที่สุด ไม่แสบตา
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },

  // 🔤 โซนตัวอักษร (Typography - น้ำตาลช็อกโกแลตเข้ม คมชัดลึก)
  appTitleCenter: {
    fontSize: 30,
    fontWeight: '900',
    color: '#85586F', // หัวข้อใหญ่สีทองอมม่วงโรสโกลด์เข้ม เด่นสง่า
    textAlign: 'center',
    letterSpacing: 0.5,
    marginTop: 20,
    marginBottom: 10,
  },
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: '850',
    color: '#A07663', // หัวข้อย่อยสีน้ำตาลทอง สว่างคมชัด
    marginTop: 24,
    marginBottom: 12,
  },

  // 📦 กล่องข้อความและการ์ด (Soft Rose-Gold Cards)
  cardContainer: {
    backgroundColor: '#FFFFFF', // เนื้อการ์ดสีขาวสะอาดลอยเด่น
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: '#E0A96D', // เส้นขอบทองโรสโกลด์หรูหรา ละมุนสายตามาก
    // ใส่เงานุ่มๆ สไตล์ลักชัวรี
    shadowColor: '#A07663',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  halfCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    width: (width - 44) / 2,
    borderWidth: 1.5,
    borderColor: '#E0A96D',
    shadowColor: '#A07663',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  // 📥 ฟอร์มกรอกข้อมูล (Inputs นวลตา)
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D2424', // สีน้ำตาลเข้ม อ่านง่ายชัดเจนมาก
    marginBottom: 8,
  },
  inputBox: {
    backgroundColor: '#FFFDFB',
    borderWidth: 1.5,
    borderColor: '#E0A96D',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2424',
  },

  // 🔘 ปุ่มกด (Elegant Rose-Gold Button)
  primaryBtn: {
    backgroundColor: '#E0A96D', // ปุ่มสีทองโรสโกลด์เนื้อนุ่ม
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#E0A96D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryBtnText: {
    color: '#FFFFFF', // ตัวหนังสือบนปุ่มใช้สีขาวบริสุทธิ์เพื่อความคลีนหรู
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  // 📊 แดชบอร์ด ผลการคำนวณ
  bmrHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bmrTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D2424',
    marginLeft: 8,
  },
  bmrValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  bmrSubValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#A07663',
    marginLeft: 6,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: '#F5EDE6',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#E0A96D', // แถบวิ่งสีทองโรสโกลด์พรีเมียม
    borderRadius: 999,
  },
  bmrFooterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#A07663',
    textAlign: 'center',
  },

  // 💧 ส่วนเสริมครึ่งการ์ด
  halfCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#A07663',
    marginBottom: 6,
  },
  halfCardValue: {
    fontSize: 26,
    fontWeight: '900',
    color: '#85586F',
    marginBottom: 4,
  },
  halfCardSub: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E0A96D',
  },

  // 🥗 โซนรายการอาหารและตารางท่าฝึก
  mealRatioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  mealBadge: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  mealBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  foodMealTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#85586F',
  },
  foodMealName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2424', // ตัวหนังสือสีน้ำตาลช็อกโกแลตเข้ม ชัดกริบบนพื้นขาว
    marginTop: 4,
  },
  foodCalories: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
    backgroundColor: '#E0A96D', 
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },
});