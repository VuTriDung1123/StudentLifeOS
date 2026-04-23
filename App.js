import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native';

// Khởi tạo trước một bảng màu chuẩn "Sakura Mode"
const theme = {
  background: '#FFF0F5', // Hồng nhạt
  primary: '#FF69B4',    // Hồng đậm (Hot Pink)
  card: '#FFFFFF',
  text: '#333333',
  accent: '#FFB7C5'      // Màu cánh hoa anh đào
};

export default function App() {
  // Demo dữ liệu đếm ngược (Sẽ tách ra component riêng sau)
  const targetDate = new Date('2026-06-01'); // Mục tiêu thi
  const today = new Date();
  const daysLeft = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Life OS</Text>
        <Text style={styles.subtitle}>Chào buổi sáng! Sẵn sàng cày task chưa?</Text>
      </View>

      {/* Widget Đếm ngược */}
      <View style={styles.widgetCard}>
        <Text style={styles.widgetTitle}>🎯 Mục tiêu IELTS</Text>
        <Text style={styles.countdownText}>{daysLeft} Ngày</Text>
        <Text style={styles.widgetSub}>Đến kỳ thi tháng 6/2026</Text>
      </View>

      {/* Nút bấm Demo */}
      <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.buttonText}>+ Thêm Voice Note Nhanh</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.primary,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  widgetCard: {
    backgroundColor: theme.card,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, // Đổ bóng cho Android
    marginBottom: 20,
    borderWidth: 1,
    borderColor: theme.accent,
  },
  widgetTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.text,
  },
  countdownText: {
    fontSize: 42,
    fontWeight: '900',
    color: theme.primary,
    marginVertical: 10,
  },
  widgetSub: {
    fontSize: 14,
    color: '#888',
  },
  actionButton: {
    backgroundColor: theme.primary,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});