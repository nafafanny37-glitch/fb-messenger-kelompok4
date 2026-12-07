import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

export default function ChatItem({ chat, onEdit, onDelete, onAdd }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
      }}
    >
      <Avatar nama={chat.nama} size={58} online={chat.status === 'online'} />

      <View style={{ flex: 1, marginLeft: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text
            numberOfLines={1}
            style={{ color: '#fff', fontSize: 17, fontWeight: '600', flex: 1 }}
          >
            {chat.nama}
          </Text>
          <Text style={{ color: '#b0b3b8', fontSize: 13, marginLeft: 8 }}>{chat.waktu}</Text>
        </View>

        <Text numberOfLines={1} style={{ color: '#b0b3b8', fontSize: 15, marginTop: 3 }}>
          {chat.pesan}
        </Text>
      </View>

      <TouchableOpacity onPress={() => onEdit(chat)} style={{ padding: 6 }}>
        <Ionicons name="create-outline" size={22} color="#0a84ff" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(chat)} style={{ padding: 6 }}>
        <Ionicons name="trash-outline" size={22} color="#ff453a" />
      </TouchableOpacity>

      {/* TAMBAH DATA (di samping tombol hapus) */}
      <TouchableOpacity onPress={() => onAdd(chat)} style={{ padding: 6 }}>
        <Ionicons name="add-circle-outline" size={24} color="#31a24c" />
      </TouchableOpacity>
    </View>
  );
}