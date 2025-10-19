import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View, TextInput } from "react-native";

const FlatList = () => {

    const [name, setName] = useState('');
    const [cgpa, setCgpa] = useState('');

    const [students, setStudents] = useState([
        {id:101,name:'Ali',cgpa:3.5},
        {id:102,name:'Ahmed',cgpa:3.8},
        {id:103,name:'Sohaib',cgpa:3.2},
        {id:104,name:'Sara',cgpa:3.9},
        {id:105,name:'Zain',cgpa:3.4},  
    ])
    const ShowStudents = ({item}) => {
        <View style={{borderWidth:1,borderColor:'black',borderRadius:8,padding:8,margin:10,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
            <View>
                <Text style={{fontSize:18,fontWeight:'bold'}}>Name: {item.name}</Text>
                <Text style={{fontSize:16,fontWeight:'bold'}}>CGPA: {item.cgpa}</Text>
            </View>
            <Button title="Delete"
            onPress={() => deleteStudent(item.id)}
            />
        </View>

    }

    const deleteStudent = (id) => {
        const newData = students.filter((s) => s.id != id);
        setStudents(newData);
    } 

    const addToList = () => {
        let newStud ={id:101 + students.length,name : name,cgpa:cgpa};
        setStudents([...students,newStud]);
        // students.push(newStud);
    }




    return(
        <View style={{flex:1,backgroundColor:'white'}}>
            <View style={{margin:20}}>
                <TextInput placeholder="Name"
                style={{borderWidth:1,borderColor:'black',borderRadius:8,padding:8,marginBottom:10,}}
                placeholderTextColor={"grey"}
                onChangeText={(text) => setName(text)}
                />
                <TextInput placeholder="CGPA"
                style={{borderWidth:1,borderColor:'black',borderRadius:8,padding:8,marginBottom:10,}}
                placeholderTextColor={"grey"}
                onChangeText={(text) => setCgpa(text)}
                />
                <Button title="Add Student"
                onPress={addToList}
                />
            </View>
            <View>

            <FlatList
            data={students}
            renderItem={item => <ShowStudents item={item} />}
            keyExtractor={item => item.id.toString()}
            />
            </View>

        </View>


    
    );

};
export default FlatList;