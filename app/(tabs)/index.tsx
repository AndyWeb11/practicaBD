import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { appFirebase } from '@/hooks/credenciales';
import { collection, getDocs, getFirestore } from 'firebase/firestore';

export default function HomeScreen() {
  // Firestore: obtener usuarios desde la colección "Usuarios"
  const [usuarios, setUsuarios] = useState<Array<{ nombre?: string; pasatiempo?: string }>>([]);

  useEffect(() => {
    const db = getFirestore(appFirebase);

    const fetchUsuarios = async () => {
      try {
        const consulta = await getDocs(collection(db, 'Usuarios'));
        const valores = consulta.docs.map((d) => {
          const data = d.data() as any;
          return {
            nombre: data?.nombre ?? '(sin nombre)',
            pasatiempo: data?.pasatiempo ?? '(sin pasatiempo)',
          };
        });
        setUsuarios(valores);
      } catch (error) {
        console.error('Error al obtener documentos', error);
      }
    };

    fetchUsuarios();
  }, []);
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome Teacher!</ThemedText>
        <HelloWave />
      </ThemedView>
      
      {/* Sección: lista de usuarios obtenidos desde Firestore */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Prueba de Base de Datos — Usuarios</ThemedText>
        <ThemedText>Nombre — Pasatiempo</ThemedText>
        {usuarios.length === 0 ? (
          <ThemedText>(No hay usuarios cargados)</ThemedText>
        ) : (
          usuarios.map((usuario, index) => (
            <ThemedText key={index}>
              {usuario.nombre} — {usuario.pasatiempo}
            </ThemedText>
          ))
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
