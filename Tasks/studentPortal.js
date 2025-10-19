import React, { useState } from "react";
import { Button, Text, TextInput, View, Alert, ScrollView } from "react-native";

const StudentPortal = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [section, setSection] = useState("");
  const [count, setCount] = useState(0);
  const [students, setStudents] = useState([]);
  const [foundStudent, setFoundStudent] = useState(null);
  const [showall, setShowAll] = useState(false);

  const DeleteAll = () => {
    setStudents([]);
    setCount(0);
    setFoundStudent(null);
    setShowAll(false);
    Alert.alert("All Data Deleted");
  };

  const Search = (searchName) => {
    let found = null;

    for (let i = 0; i < students.length; i++) {
      if (students[i].sname.toLowerCase() === searchName.toLowerCase()) {
        found = students[i];
        break;
      }
    }

    if (found !== null) {
      setFoundStudent(found);
      setShowAll(false);
    } else {
      setFoundStudent(null);
      Alert.alert(`No Result Found with the Name ${searchName}`);
    }
  };

  const ShowAll = () => {
    if (students.length === 0) {
      Alert.alert("No Student Found");
    } else {
      setShowAll(true);
      setFoundStudent(null);
    }
  };

  const Add = () => {
    let exists = false;

    for (let i = 0; i < students.length; i++) {
      if (students[i].sname.toLowerCase() === name.toLowerCase()) {
        exists = true;
        break;
      }
    }

    if (exists) {
      Alert.alert("Duplicate",` A student with name "${name}" already exists!`);
      return;
    }

    if (name === "" || age === "" || cgpa === "" || section==="") {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const newStudent = { sname: name, sage: age, scgpa: cgpa,ssection:section };
    setStudents([...students, newStudent]);
    setCount(count + 1);
    setName("");
    setAge("");
    setCgpa("");
    setSection("");
    setShowAll(false);
  };

  return (
    <ScrollView style={{ backgroundColor: "white", flex: 1, padding: 20 ,marginTop:10}}>
      <Text style={{ textAlign: "center", fontSize: 40, fontWeight: "bold" }}>
        Student Portal
      </Text>

      <Text
        style={{
          textAlign: "right",
          fontSize: 20,
          fontWeight: "bold",
          color: "red",
        }}
      >
        Count: {count}
      </Text>

      {/* Name */}
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Name</Text>
        <TextInput
          placeholder="Enter Name"
          value={name}
          style={{ borderWidth: 2, color: "black", padding: 5 }}
          placeholderTextColor={"grey"}
          onChangeText={setName}
        />
      </View>

      {/* Age */}
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Age</Text>
        <TextInput
          placeholder="Enter Age"
          value={age}
          keyboardType="numeric"
          style={{ borderWidth: 2, color: "black", padding: 5 }}
          placeholderTextColor={"grey"}
          onChangeText={setAge}
        />
      </View>

      {/* CGPA */}
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>CGPA</Text>
        <TextInput
          placeholder="Enter CGPA"
          value={cgpa}
          style={{ borderWidth: 2, color: "black", padding: 5 }}
          placeholderTextColor={"grey"}
          onChangeText={setCgpa}
        />
      </View>

       {/* Section */}
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Section</Text>
        <TextInput
          placeholder="Enter Section"
          value={cgpa}
          style={{ borderWidth: 2, color: "black", padding: 5 }}
          placeholderTextColor={"grey"}
          onChangeText={setCgpa}
        />
      </View>

      {/* Buttons */}
      <View style={{ margin: 10 }}>
        <Button title="Add" onPress={Add} />
      </View>

      <View style={{ margin: 10 }}>
        <Button title="Search" onPress={() => Search(name)} />
      </View>

      <View style={{ margin: 10 }}>
        <Button title="Show All" onPress={ShowAll} />
      </View>

      <View style={{ margin: 10 }}>
        <Button title="Delete All" onPress={DeleteAll} />
      </View>

      
      {foundStudent ? (
        <View style={{ borderWidth: 2, padding: 10 }}>
          <Text style={{ fontSize: 25, textAlign: "center", fontWeight: "bold" }}>Search Result</Text>
          <Text style={{ fontSize: 18 }}>Name: {foundStudent.sname}</Text>
          <Text style={{ fontSize: 18 }}>Age: {foundStudent.sage}</Text>
          <Text style={{ fontSize: 18 }}>CGPA: {foundStudent.scgpa}</Text>
        </View>
      ) : null}

      
      {showall ? (
        <View>
          {students.map((stu, index) => (
            <View key={index} style={{ borderWidth: 1, padding: 10, margin: 5 }}>
              <Text style={{ fontSize: 28 ,textAlign:"center",marginBottom:18 }}>All Students</Text>
              <Text style={{ fontSize: 18 }}>Name: {stu.sname}</Text>
              <Text style={{ fontSize: 18 }}>Age: {stu.sage}</Text>
              <Text style={{ fontSize: 18 }}>CGPA: {stu.scgpa}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
};

export default StudentPortal;