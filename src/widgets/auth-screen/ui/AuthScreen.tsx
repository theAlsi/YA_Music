import React, { useCallback, useState } from 'react';

import { Alert, Clipboard, Linking, Pressable, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { deviceAuth, DeviceCode } from '@shared/api';
import { saveToken } from '@shared/storage';
import { useTheme } from '@shared/theme';
import { IconButton } from '@shared/ui';

import { useStyles } from './AuthScreen.styles';

interface AuthScreenProps {
  onClose: () => void;
}

const AuthScreenComponent = ({ onClose }: AuthScreenProps) => {
  const styles = useStyles();
  const { colors } = useTheme();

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
          <Icon name="open-outline" size={24} color={colors.text_base} />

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
          color={colors.text_base}
          size={24}
          onPress={handleCopy}
        />
      </View>

      <View style={styles.status}>
        <Icon
          name="information-circle-outline"
          size={24}
          color={colors.text_secondary}
        />

        <Text style={styles.textCode}>{status}</Text>
      </View>

      <View style={styles.close}>
        <Pressable disabled={!isSuccess} onPress={onClose}>
          <View style={styles.pressClose}>
            <Text
              style={[
                styles.textClose,
                !isSuccess && { color: colors.text_secondary },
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
