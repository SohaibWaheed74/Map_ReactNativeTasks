import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { RadioButton } from "react-native-paper";

const QuizSystem = () => {
  const [questions] = useState([
    {
      q: "What is the capital of Pakistan?",
      o1: "Lahore",
      o2: "Islamabad",
      o3: "Rawalpindi",
      o4: "Karachi",
      sol: "o2",
    },
    {
      q: "What is the national language of Pakistan?",
      o1: "English",
      o2: "Punjabi",
      o3: "Urdu",
      o4: "Sindhi",
      sol: "o3", 
    },
    {
      q: "What is 2 + 2?",
      o1: "3",
      o2: "4",
      o3: "5",
      o4: "6",
      sol: "o2",
    },
  ]);

  const [index, setIndex] = useState(0);
  const [op, setOp] = useState(null);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const checkAnswer = () => {
    if (op === null) {
      Alert.alert("Please select an option!");
      return;
    }

    // ✅ correctly updates score
    setScore((prevScore) => {
      const correct = op === questions[index].sol;
      return correct ? prevScore + 10 : prevScore;
    });

    if (index === questions.length - 1) {
      setIsSubmitted(true);
    } else {
      setIndex(index + 1);
      setOp(null);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setOp(null);
    setScore(0);
    setIsSubmitted(false);
  };

  const currentQ = questions[index];

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ backgroundColor: "green", padding: 15 }}>
        <Text
          style={[ss.txt, { fontSize: 30, textAlign: "center", color: "white" }]}
        >
          Quiz {index + 1}
        </Text>
      </View>

      {!isSubmitted && (
        <View style={{ margin: 20 }}>
          <Text style={[ss.txt, { marginBottom: 10 }]}>
            Q{index + 1}: {currentQ.q}
          </Text>

          <View style={ss.vRadios}>
            {["o1", "o2", "o3", "o4"].map((opt, i) => (
              <View
                key={i}
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                <RadioButton
                  status={op === opt ? "checked" : "unchecked"}
                  onPress={() => setOp(opt)}
                />
                <Text style={ss.txt}>{currentQ[opt]}</Text>
              </View>
            ))}
          </View>

          <View style={{ width: "70%", alignSelf: "center", marginTop: 10 }}>
            <Button
              title={index === questions.length - 1 ? "Submit" : "Next"}
              onPress={checkAnswer}
            />
          </View>
        </View>
      ) }

      <View style={ss.vRadios}>
        <Text style={ss.txt}>
          Question: { index + 1} /{" "}
          {questions.length}
        </Text>
        <Text style={ss.txt}>Score: {score}</Text>
        <Button title="Restart Quiz" onPress={restartQuiz} />
      </View>
    </View>
  );
};

const ss = StyleSheet.create({
  txt: { fontSize: 20, color: "black" },
  vRadios: {
    borderColor: "green",
    borderWidth: 2,
    margin: 10,
    padding: 15,
    borderRadius: 20,
  },
});

export default QuizSystem;
