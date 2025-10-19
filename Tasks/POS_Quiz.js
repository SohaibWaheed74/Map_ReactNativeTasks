import React, { useState } from "react";
import { Button, Text, TextInput, View, Alert, ScrollView } from "react-native";
import { Checkbox, RadioButton } from "react-native-paper";

const POS_Quiz = () => {
    const [gender, setGender] = useState('male');
    const [discount, setDiscount] = useState(false);
    const [quantity, setQuantity] = useState();
    const [bill, setBill] = useState(0);

    const calculate = () => {
        let tbill = 0;
        let mprice = 50;
        let fprice = 45;

        if(gender =="male" && discount==true)
        {
            tbill=mprice*quantity;
            tbill=tbill-(tbill * 0.07);
            setBill(tbill);
        }
        else if(gender == "female" && discount==true)
        {
            tbill=fprice*quantity;
            tbill=tbill-(tbill * 0.07);
            setBill(tbill);
        }
        else if(gender == "male" && discount==false)
        {
            tbill = mprice * quantity;
            setBill(tbill);
        }
        else if(gender == "female"&& discount==false)
        {
            tbill = fprice * quantity;
            setBill(tbill);

        }
    }



    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: 'white' }}>
            <View style={{ backgroundColor: 'white' }}>
                <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center", }}>POS System</Text>
            </View>
            <View>
                <TextInput placeholder="Enter Quantity"
                    style={{ borderWidth: 2, color: "black", padding: 5, marginTop: 10 }}
                    placeholderTextColor={"grey"}
                    onChangeText={setQuantity} />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <RadioButton
                        status={gender == 'male' ? 'checked' : 'unchecked'}
                        onPress={() => { setGender("male") }}
                    />
                    <Text style={{ fontSize: 16 }}>Male</Text>

                    <RadioButton
                        status={gender == 'female' ? 'checked' : 'unchecked'}
                        onPress={() => { setGender("female") }}
                    />
                    <Text style={{ fontSize: 16, }}>Female</Text>
                </View>
            </View>

            <View style={{ flexDirection: 'row', }}>
             

                    <Checkbox status={discount ? "checked" : "unchecked"}
                        onPress={() => { setDiscount(!discount) }}
                    />
                    <Text>Apply Discount</Text>
                
            </View>
            <View>
                <Button title="Calculate Total"
                onPress={calculate}
                />
            </View>
            <View>
                <Text style={{ fontSize: 20 }}>Total Bill: {bill}</Text>
                <Text>Thankyou</Text>
            </View>






        </View>


    );
};
export default POS_Quiz;