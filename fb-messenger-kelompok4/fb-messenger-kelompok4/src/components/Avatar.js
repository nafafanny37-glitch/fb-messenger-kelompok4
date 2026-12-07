import React from 'react';
import { View, Text } from 'react-native';

const WARNA = ['#3b5bdb', '#0c8599', '#9c36b5', '#c2255c', '#e67700', '#2b8a3e'];

export default function Avatar({ nama = '?', size = 60, online = false, ring = false }) {
  const kata = nama.trim().split(/\s+/);
  const inisial = (kata[0]?.[0] || '?') + (kata[1]?.[0] || '');
  const total = nama.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const warna = WARNA[total % WARNA.length];
  const dot = Math.max(12, size * 0.22);

  return (
    <View
      style={{
        width: size + (ring ? 8 : 0),
        height: size + (ring ? 8 : 0),
        borderRadius: 100,
        borderWidth: ring ? 3 : 0,
        borderColor: '#0a84ff',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: warna,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: size * 0.34 }}>
          {inisial.toUpperCase()}
        </Text>
      </View>

      {online && (
        <View
          style={{
            position: 'absolute',
            right: ring ? 2 : 0,
            bottom: ring ? 2 : 0,
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            backgroundColor: '#31a24c',
            borderWidth: 2,
            borderColor: '#000',
          }}
        />
      )}
    </View>
  );
}