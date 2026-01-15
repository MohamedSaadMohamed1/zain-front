import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createTrader } from '../../store/slices/traderSlice';
import { AdminStackParamList } from '../../types';
import { Button, Input, Card } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

type CreateTraderScreenNavigationProp = NativeStackNavigationProp<
  AdminStackParamList,
  'CreateTrader'
>;

interface Props {
  navigation: CreateTraderScreenNavigationProp;
}

const CreateTraderScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.trader);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  const validate = () => {
    let valid = true;
    const newErrors = { name: '', email: '', password: '', phone: '' };

    if (!name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const traderData = {
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
      };

      await dispatch(createTrader(traderData)).unwrap();
      showSuccessToast('Trader created successfully!');
      navigation.goBack();
    } catch (error: any) {
      showErrorToast(error || 'Failed to create trader');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card>
          <Text style={styles.title}>Create New Trader</Text>

          <Input
            label="Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter trader name"
            error={errors.name}
          />

          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            secureTextEntry
            error={errors.password}
          />

          <Input
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            error={errors.phone}
          />

          <Button title="Create Trader" onPress={handleSubmit} loading={isLoading} />
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
});

export default CreateTraderScreen;
