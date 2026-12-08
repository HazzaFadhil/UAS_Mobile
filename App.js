import { useState } from 'react';
import {
  Platform,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SimpleForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = () => {
    if (!username.trim()) {
      setMsg('Username wajib diisi');
      return;
    }
    if (!agree) {
      setMsg('Centang ketentuan dulu');
      return;
    }
    setMsg(`Berhasil: ${username}`);
  };

  const handleReset = () => {
    setUsername('');
    setPassword('');
    setAgree(false);
    setMsg('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={styles.row}>
        <Text>Setuju ketentuan</Text>
        <Switch value={agree} onValueChange={setAgree} />
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnGray} onPress={handleReset}>
          <Text>Reset</Text>
        </TouchableOpacity>
      </View>

      {msg ? <Text style={styles.msg}>{msg}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 12 : 48,
    paddingHorizontal: 16,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  btn: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnGray: {
    backgroundColor: '#e5e7eb',
    padding: 12,
    borderRadius: 6,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  msg: {
    fontWeight: 'bold',
  },
});