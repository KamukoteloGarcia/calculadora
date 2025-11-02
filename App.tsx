// App.js
// Calculadora moderna em React Native - "KAMU APP"
// Instruções: Cole este arquivo como App.js em um projeto Expo (expo init) e rode `expo start`.

import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function App() {
  // Estado principal
  const [current, setCurrent] = useState('0'); // número/entrada atual exibida
  const [previous, setPrevious] = useState(null); // número salvo quando operador é pressionado
  const [operator, setOperator] = useState(null); // '+', '-', '×', '÷'
  const [overwrite, setOverwrite] = useState(false); // indica se a próxima digitação sobrescreve

  // Função ao pressionar dígitos e ponto
  function handleDigitPress(digit) {
    if (overwrite) {
      // se veio de = ou operador, sobrescreve
      setCurrent(digit === '.' ? '0.' : digit);
      setOverwrite(false);
      return;
    }

    // evitar múltiplos zeros à esquerda
    if (current === '0' && digit === '0') return;

    // controlar ponto decimal único
    if (digit === '.' && current.includes('.')) return;

    setCurrent(prev => (prev === '0' && digit !== '.' ? digit : prev + digit));
  }

  // Operadores + - × ÷
  function handleOperatorPress(nextOperator) {
    if (operator && !overwrite) {
      // se já tinha operador e o usuário digitou novo operador, calcula primeiro
      const result = computeResult();
      setPrevious(result);
      setCurrent(String(result));
    } else {
      setPrevious(current);
    }
    setOperator(nextOperator);
    setOverwrite(true);
  }

  // Calcula o resultado usando previous, operator e current
  function computeResult() {
    if (!operator || previous == null) return parseFloat(current);

    const prev = parseFloat(previous);
    const curr = parseFloat(current);
    let res = 0;

    switch (operator) {
      case '+':
        res = prev + curr;
        break;
      case '-':
        res = prev - curr;
        break;
      case '×':
        res = prev * curr;
        break;
      case '÷':
        if (curr === 0) return 'Erro';
        res = prev / curr;
        break;
      default:
        return curr;
    }

    // Limitar casas decimais para evitar números longos
    const rounded = Math.round((res + Number.EPSILON) * 100000000) / 100000000;
    return rounded;
  }

  function handleEqualPress() {
    const result = computeResult();
    setCurrent(String(result));
    setPrevious(null);
    setOperator(null);
    setOverwrite(true);
  }

  function handleClear() {
    setCurrent('0');
    setPrevious(null);
    setOperator(null);
    setOverwrite(false);
  }

  function handleDelete() {
    if (overwrite || current.length === 1) {
      setCurrent('0');
      setOverwrite(false);
      return;
    }
    setCurrent(prev => prev.slice(0, -1));
  }

  function handleToggleSign() {
    if (current === '0') return;
    setCurrent(prev => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
  }

  function handlePercent() {
    setCurrent(prev => String(parseFloat(prev) / 100));
  }

  // Botões da calculadora (organizados em linhas)
  const buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', 'DEL', '='],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>KAMU APP</Text>
        <Text style={styles.headerSubtitle}>Calculadora moderna</Text>
      </View>

      {/* Display */}
      <View style={styles.displayContainer}>
        {previous !== null && operator && (
          <Text style={styles.previousText}>{previous} {operator}</Text>
        )}
        <Text
          style={styles.currentText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {current}
        </Text>
      </View>

      {/* Teclado */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View style={styles.row} key={`row-${rowIndex}`}>
            {row.map((label) => {
              const isOperator = ['+', '-', '×', '÷', '='].includes(label);
              const isAccent = ['C', 'DEL', '±', '%'].includes(label);
              const buttonStyle = [
                styles.button,
                isOperator && styles.operatorButton,
                isAccent && styles.accentButton,
                label === '0' && styles.zeroButton,
              ];

              return (
                <TouchableOpacity
                  key={label}
                  style={buttonStyle}
                  activeOpacity={0.7}
                  onPress={() => {
                    if (label >= '0' && label <= '9') return handleDigitPress(label);
                    if (label === '.') return handleDigitPress('.');
                    if (['+', '-', '×', '÷'].includes(label)) return handleOperatorPress(label);
                    if (label === '=') return handleEqualPress();
                    if (label === 'C') return handleClear();
                    if (label === 'DEL') return handleDelete();
                    if (label === '±') return handleToggleSign();
                    if (label === '%') return handlePercent();
                  }}
                >
                  <Text style={[styles.buttonText, isOperator && styles.operatorText]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1724', // tom escuro moderno
    padding: 16,
  },
  header: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginTop: 4,
  },
  displayContainer: {
    minHeight: 140,
    justifyContent: 'center',
    alignItems: 'flex-end',
    padding: 12,
    marginBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 12,
  },
  previousText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 18,
    alignSelf: 'flex-end',
  },
  currentText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '600',
    marginTop: 6,
  },
  buttonsContainer: {
    marginTop: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 6,
    height: 72,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  zeroButton: {
    flex: 2,
    alignItems: 'flex-start',
    paddingLeft: 28,
  },
  operatorButton: {
    backgroundColor: 'rgba(99,102,241,0.95)',
  },
  accentButton: {
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  buttonText: {
    fontSize: 22,
    color: '#e6eef8',
    fontWeight: '600',
  },
  operatorText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
});
