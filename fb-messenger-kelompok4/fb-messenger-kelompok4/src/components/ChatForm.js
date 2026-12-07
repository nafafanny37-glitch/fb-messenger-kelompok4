import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const inputStyle = {
  backgroundColor: '#242526',
  color: '#fff',
  borderRadius: 12,
  paddingHorizontal: 14,
  paddingVertical: 11,
  fontSize: 15,
  marginBottom: 14,
};

const labelStyle = { color: '#b0b3b8', fontSize: 13, marginBottom: 6, fontWeight: '600' };

export default function ChatForm({
  visible,
  nama, setNama,
  pesan, setPesan,
  waktu, setWaktu,
  status, setStatus,
  onSave,
  onCancel,
  isEdit,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onCancel}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' }}
      >
        <View
          style={{
            backgroundColor: '#18191a',
            padding: 20,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 18 }}>
            {isEdit ? 'Edit Percakapan' : 'Pesan Baru'}
          </Text>

          <Text style={labelStyle}>Nama kontak</Text>
          <TextInput
            value={nama}
            onChangeText={setNama}
            placeholder="Contoh: Teman Kost"
            placeholderTextColor="#6b6f76"
            style={inputStyle}
          />

          <Text style={labelStyle}>Pesan terakhir</Text>
          <TextInput
            value={pesan}
            onChangeText={setPesan}
            placeholder="Tulis pesan"
            placeholderTextColor="#6b6f76"
            style={inputStyle}
          />

          <Text style={labelStyle}>Waktu</Text>
          <TextInput
            value={waktu}
            onChangeText={setWaktu}
            placeholder="Kosongkan untuk otomatis (hari ini)"
            placeholderTextColor="#6b6f76"
            style={inputStyle}
          />

          <Text style={labelStyle}>Status</Text>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
            {['online', 'offline'].map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setStatus(s)}
                style={{
                  flex: 1,
                  paddingVertical: 11,
                  borderRadius: 12,
                  alignItems: 'center',
                  backgroundColor: status === s ? '#0a84ff' : '#242526',
                }}
              >
                <Text style={{ color: '#fff', fontWeight: '600' }}>
                  {s === 'online' ? 'Online' : 'Offline'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity
              onPress={onCancel}
              style={{
                flex: 1,
                backgroundColor: '#3a3b3c',
                paddingVertical: 13,
                borderRadius: 12,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Batal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onSave}
              style={{
                flex: 1,
                backgroundColor: '#0a84ff',
                paddingVertical: 13,
                borderRadius: 12,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                {isEdit ? 'Update' : 'Simpan'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}