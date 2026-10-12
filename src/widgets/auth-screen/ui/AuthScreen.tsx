import React, { useCallback, useState } from 'react';

import {
  Alert,
  Clipboard,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { deviceAuth, DeviceCode } from '@shared/api';
import { saveToken } from '@shared/storage';
import {
  BACKGROUND_SURFACE_2,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  LINEAR_GRADIENT,
  RADIUS_PANEL,
} from '@shared/theme';
import { IconButton } from '@shared/ui';

interface AuthScreenProps {
  onClose: () => void;
}

const AuthScreenComponent = ({ onClose }: AuthScreenProps) => {
  const [userCode, setUserCode] = useState<string | null>(null);

  const [status, setStatus] = useState('Ожидайте ввода кода в браузере...');

  const [isSuccess, setIsSuccess] = useState(false);

  const startAuthScreen = useCallback(async () => {
    try {
      const token = await deviceAuth(
        async (code: DeviceCode) => {
          setUserCode(code.user_code);
          setStatus('Перейдите по ссылке и введите код');
          await Linking.openURL(code.verification_url); // обычно https://ya.ru/device
        },
        {
          pollInterval: 2, // можно не указывать, возьмётся из ответа сервера
          timeout: 300,
          shouldCancel: () => false, // можно привязать к кнопке отмены
        },
      );

      // Сохраняем токен в Keychain
      await saveToken(token.access_token);
      setStatus('Успешно! Токен сохранён.');

      setIsSuccess(true);
    } catch (e: any) {
      Alert.alert('Ошибка авторизации', e.message);
      setStatus('Ошибка: ' + e.message);
    }
  }, []);

  const handleCopy = () => {
    if (userCode) Clipboard.setString(userCode);
    Alert.alert('Успех', 'Текст скопирован в буфер обмена');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Получение токена авторизации</Text>

      <Text style={styles.description}>
        {
          'Для работы с сервисом необходимо получить токен авторизации.\nОткройте страницу авторизации в браузере и введите код.'
        }
      </Text>

      <Pressable onPress={startAuthScreen}>
        <View style={styles.button}>
          <Icon name="open-outline" size={24} color={COLOR_TEXT_BASE} />

          <Text style={styles.buttonText}>
            Открыть страницу авторизации в браузере
          </Text>
        </View>
      </Pressable>

      <Text style={styles.codeTitle}>Код авторизации</Text>
      <View style={styles.code}>
        <Text selectable>{userCode}</Text>

        <IconButton
          disabled={!userCode}
          name="copy-outline"
          color={COLOR_TEXT_BASE}
          size={24}
          onPress={handleCopy}
        />
      </View>

      <View style={styles.status}>
        <Icon
          name="information-circle-outline"
          size={24}
          color={COLOR_TEXT_SECONDARY}
        />

        <Text style={styles.textCode}>{status}</Text>
      </View>

      <View style={styles.close}>
        <Pressable disabled={!isSuccess} onPress={onClose}>
          <View style={styles.pressClose}>
            <Text
              style={[
                styles.textClose,
                !isSuccess && { color: COLOR_TEXT_SECONDARY },
              ]}
            >
              Закрыть
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export const AuthScreen = React.memo(AuthScreenComponent);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
    width: 700,
    height: 450,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    color: COLOR_TEXT_BASE,
  },
  description: {
    fontSize: 16,
    color: COLOR_TEXT_SECONDARY,
  },
  button: {
    experimental_backgroundImage: LINEAR_GRADIENT,
    padding: 16,
    borderRadius: RADIUS_PANEL,
    cursor: 'pointer',
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: COLOR_TEXT_BASE,
  },
  code: {
    padding: 16,
    backgroundColor: BACKGROUND_SURFACE_2,
    borderRadius: RADIUS_PANEL,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeTitle: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 14,
  },
  textCode: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 16,
  },
  status: {
    padding: 16,
    backgroundColor: BACKGROUND_SURFACE_2,
    borderRadius: RADIUS_PANEL,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  close: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  textClose: {
    fontSize: 24,
    color: COLOR_TEXT_BASE,
  },
  pressClose: {
    backgroundColor: BACKGROUND_SURFACE_2,
    cursor: 'pointer',
    padding: 16,
    borderRadius: RADIUS_PANEL,
  },
});
