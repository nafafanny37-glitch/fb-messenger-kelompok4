import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ChatForm from '../components/ChatForm';
import ChatItem from '../components/ChatItem';
import Avatar from '../components/Avatar';
import { getChats, insertChat, updateChat, deleteChat } from '../database/database';

// ============================================
// IDENTITAS  <-- GANTI 3 BARIS INI
// ============================================
const NAMA = 'Aziz';
const NOMOR_KELOMPOK = '4';
const NAMA_KELOMPOK = 'Messenger';

const KELOMPOK = `Kelompok ${NOMOR_KELOMPOK} - ${NAMA_KELOMPOK}`;
const IDENTITAS = `${NAMA} • NIM 102240001 • IM24 A • Informatika ITSNU Pekalongan`;

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const hariIni = () => {
  const d = new Date();
  return `${d.getDate()} ${BULAN[d.getMonth()]}`;
};

export default function MessengerScreen() {
  // STATE DATA
  const [chats, setChats] = useState([]);
  const [cari, setCari] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // STATE FORM
  const [formVisible, setFormVisible] = useState(false);
  const [nama, setNama] = useState('');
  const [pesan, setPesan] = useState('');
  const [waktu, setWaktu] = useState('');
  const [status, setStatus] = useState('online');
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  const loadData = async () => {
    try {
      const data = await getChats();
      setChats(data);
    } catch (error) {
      console.log('❌ LOAD DATA ERROR:', error);
      Alert.alert('Error', 'Gagal mengambil data percakapan');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await loadData();
    } finally {
      setRefreshing(false);
    }
  };

  // FORM HELPER
  const resetForm = () => {
    setNama('');
    setPesan('');
    setWaktu('');
    setStatus('online');
    setEditId(null);
    setFormVisible(false);
  };

  const validateForm = () => {
    if (!nama.trim()) {
      Alert.alert('Validasi', 'Nama kontak harus diisi');
      return false;
    }
    if (!pesan.trim()) {
      Alert.alert('Validasi', 'Pesan harus diisi');
      return false;
    }
    return true;
  };

  // CREATE / UPDATE
  const handleSave = async () => {
    if (!validateForm()) return;

    const waktuFinal = waktu.trim() || hariIni();

    try {
      if (editId !== null) {
        await updateChat(editId, nama, pesan, waktuFinal, status);
        Alert.alert('Berhasil', 'Percakapan berhasil diupdate');
      } else {
        await insertChat(nama, pesan, waktuFinal, status);
        Alert.alert('Berhasil', 'Percakapan berhasil ditambahkan');
      }
      resetForm();
      await loadData();
    } catch (error) {
      console.log('❌ SAVE ERROR:', error);
      Alert.alert('Error', 'Gagal menyimpan data');
    }
  };

  // BUKA FORM
  const handleAdd = () => {
    resetForm();
    setFormVisible(true);
  };

  // TAMBAH DARI BARIS: form baru dengan nama kontak terisi otomatis
  const handleAddFromItem = (item) => {
    resetForm();
    setNama(item.nama);
    setFormVisible(true);
  };

  const handleEdit = (item) => {
    setNama(item.nama);
    setPesan(item.pesan);
    setWaktu(item.waktu);
    setStatus(item.status);
    setEditId(item.id);
    setFormVisible(true);
  };

  // DELETE
  const handleDelete = (item) => {
    Alert.alert('Konfirmasi', `Hapus percakapan dengan ${item.nama}?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteChat(item.id);
            await loadData();
          } catch (error) {
            console.log('❌ DELETE ERROR:', error);
            Alert.alert('Error', 'Gagal menghapus data');
          }
        },
      },
    ]);
  };

  // SEARCH
  const q = cari.trim().toLowerCase();
  const hasil = chats.filter(
    (c) => c.nama.toLowerCase().includes(q) || c.pesan.toLowerCase().includes(q)
  );

  // HEADER LIST (search + cerita)
  const Header = (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#242526',
          borderRadius: 24,
          marginHorizontal: 16,
          marginTop: 8,
          paddingHorizontal: 16,
          height: 48,
        }}
      >
        <Ionicons name="search" size={22} color="#b0b3b8" />
        <TextInput
          value={cari}
          onChangeText={setCari}
          placeholder="Tanya Meta AI atau cari"
          placeholderTextColor="#b0b3b8"
          style={{ flex: 1, color: '#fff', fontSize: 17, marginLeft: 10 }}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 16, gap: 14 }}
      >
        <TouchableOpacity onPress={handleAdd} style={{ alignItems: 'center', width: 76 }}>
          <View
            style={{
              width: 66,
              height: 66,
              borderRadius: 33,
              backgroundColor: '#242526',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="add" size={32} color="#fff" />
          </View>
          <Text style={{ color: '#fff', marginTop: 6, fontSize: 13 }}>Buat cerita</Text>
        </TouchableOpacity>

        {chats.map((c) => (
          <View key={c.id} style={{ alignItems: 'center', width: 76 }}>
            <Avatar nama={c.nama} size={58} online={c.status === 'online'} ring={c.status === 'online'} />
            <Text numberOfLines={1} style={{ color: '#fff', marginTop: 6, fontSize: 13 }}>
              {c.nama.split(' ')[0]}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#000',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 50,
      }}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* TOP BAR (nama kelompok di kiri) */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 6,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>Chat</Text>
          <Text style={{ color: '#0a84ff', fontSize: 12, fontWeight: '600' }}>{KELOMPOK}</Text>
        </View>

        <TouchableOpacity onPress={handleAdd} style={{ marginRight: 22 }}>
          <Ionicons name="create-outline" size={28} color="#fff" />
        </TouchableOpacity>
        <Ionicons name="logo-facebook" size={34} color="#fff" />
      </View>

      {/* LIST CHAT */}
      <FlatList
        data={hasil}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={Header}
        renderItem={({ item }) => (
          <ChatItem
            chat={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAdd={handleAddFromItem}
          />
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', padding: 40 }}>
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
              Belum ada percakapan
            </Text>
            <Text style={{ color: '#b0b3b8', marginTop: 6, textAlign: 'center' }}>
              Ketuk ikon pensil di kanan atas untuk memulai pesan baru.
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#fff" />
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 12 }}
      />


      {/* IDENTITAS */}
      <View style={{ alignItems: 'center', paddingVertical: 6 }}>
        <Text style={{ color: '#b0b3b8', fontSize: 12, fontWeight: '600' }}>{KELOMPOK}</Text>
        <Text style={{ color: '#6b6f76', fontSize: 11, marginTop: 2 }}>{IDENTITAS}</Text>
      </View>

      {/* BOTTOM TAB */}
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '#18191a',
          borderRadius: 32,
          marginHorizontal: 12,
          marginBottom: Platform.OS === 'ios' ? 28 : 14,
          padding: 6,
          alignItems: 'center',
        }}
      >
        {/* TAB OBROLAN: satu-satunya yang bisa diklik */}
        <TouchableOpacity
          onPress={() => {}} // sudah di tab obrolan
          style={{
            flex: 1.2,
            alignItems: 'center',
            paddingVertical: 12,
            borderRadius: 26,
            backgroundColor: '#2d3a4f',
          }}
        >
          <Ionicons name="chatbubble" size={26} color="#0a84ff" />
        </TouchableOpacity>

        {/* TAB LAIN: hanya tampilan, tidak bisa diklik (View biasa, bukan TouchableOpacity) */}
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Ionicons name="people" size={26} color="#e4e6eb" />
        </View>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Ionicons name="notifications" size={26} color="#e4e6eb" />
        </View>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Ionicons name="menu" size={28} color="#e4e6eb" />
        </View>
      </View>

      {/* FORM CRUD */}
      <ChatForm
        visible={formVisible}
        nama={nama} setNama={setNama}
        pesan={pesan} setPesan={setPesan}
        waktu={waktu} setWaktu={setWaktu}
        status={status} setStatus={setStatus}
        onSave={handleSave}
        onCancel={resetForm}
        isEdit={editId !== null}
      />
    </View>
  );
}