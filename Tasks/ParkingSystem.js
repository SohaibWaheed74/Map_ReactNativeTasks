import React, { useState } from "react";
import { Text, Button, View, FlatList, TextInput, Alert } from "react-native";
import { RadioButton } from "react-native-paper";


const ParkingSystem = () => {
    const [vehicletype, setVehicletype] = useState('car');
    const [totalearning, setTotalearning] = useState(0);
    const [regnumber, setRegistrationnumber] = useState('');
    const [search, setSearch] = useState('');
    const [vehicles, setVehicles] = useState([]);


    const addvehicle = () => {
        if (regnumber.trim() === "") {
            Alert.alert("First enter registration number");
            return;
        }
        for(let v of vehicles)
        {
            if(v.regnumber.toLowerCase() === regnumber.trim().toLowerCase())
            {
                Alert.alert("Vehicle with same registration already parked");
                return;
            }
        }
        const newVehicle = {
            regnumber: regnumber.trim(),
            vehicletype: vehicletype,
        };
        setVehicles([...vehicles, newVehicle]);
        if (vehicletype.toLowerCase() === 'car') {
            setTotalearning(totalearning + 100);
        }
        else if (vehicletype.toLowerCase() === 'bike') {
            setTotalearning(totalearning + 50);
        }
        setRegistrationnumber('');
    };

    const removevehicle = (regnumber) => {
        setVehicles(vehicles.filter((v=> v.regnumber != regnumber)));
        Alert.alert(`Vehicle ${regnumber} has parked out.`);
    }
    const searchvehicle = vehicles.filter((v)=>{return v.regnumber.toLowerCase().includes(search.toLowerCase())})


    const renderItem = ({ item }) => (
        <View style={{
            backgroundColor: '#fff', borderRadius: 12, padding: 15, marginVertical: 6, flexDirection: 'row', justifyContent: 'space-between',
            alignItems: 'center', elevation: 3,
        }}>
            <Text style={{
                backgroundColor: '#fff', borderRadius: 12, padding: 15, marginVertical: 6, flexDirection: 'row', justifyContent: 'space-between',
                alignItems: 'center', elevation: 3,
            }}>
                {item.regnumber} ({item.vehicletype})</Text>
           
            <Button
                title="ParkOut"
                onPress={()=>{removevehicle(item.regnumber)}}
            />

        </View>
    );

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>

            <View style={{ backgroundColor: 'green', height: 60 }}>
                <Text style={{ textAlign: 'center', fontSize: 30, fontWeight: 'bold', alignContent: 'center', margin: 10 }}>
                    Parking System
                </Text>
            </View>

            <View style={{ borderColor: 'green', borderRadius: 2, borderWidth: 3, padding: 10, margin: 20 }}>
                <Text style={{ textAlign: 'center', fontSize: 15, fontWeight: 'bold', color: 'green' }}>
                    Total Earning: Rs {totalearning}
                </Text>
            </View>

            <View style={{ marginTop: 10, borderWidth: 1, borderColor: 'black', borderRadius: 16, padding: 12, margin: 20 }}>

                <View>
                    <TextInput placeholder="Registration Number"
                        style={{ borderWidth: 1, borderColor: 'black', borderRadius: 8, padding: 8, marginBottom: 10, color: 'black' }}
                        placeholderTextColor={"grey"}
                        value={regnumber}
                        onChangeText={setRegistrationnumber} />
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 10, }}>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <RadioButton
                            status={vehicletype == 'car' ? 'checked' : 'unchecked'}
                            onPress={() => { setVehicletype('car') }}
                        />
                        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Car</Text>

                        <RadioButton
                            status={vehicletype == 'bike' ? 'checked' : 'unchecked'}
                            onPress={() => { setVehicletype('bike') }}
                        />
                        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Bike</Text>
                    </View>

                </View>

                <View>
                    <Button title='Park In'
                        onPress={addvehicle}
                    />
                </View>

            </View>

            <View style={{ marginTop: 0, padding: 1, margin: 20 }}>

                <TextInput placeholder="Search By Registration Number"
                    style={{ borderWidth: 1, borderColor: 'black', borderRadius: 8, padding: 8, marginBottom: 10,color: 'black' }}
                    placeholderTextColor={"grey"} 
                    value={search}
                    onChangeText={setSearch}
                    />

            </View>
            {(searchvehicle.length === 0 && search.trim() === '') ? (        
                <FlatList
                data={vehicles}
                keyExtractor={item => item.regnumber}
                renderItem={renderItem}
                style={{ marginTop: 10 }}
                
            />
           ) : searchvehicle.length > 0 ? (

            <FlatList
                data={searchvehicle}
                keyExtractor={item => item.regnumber}
                renderItem={renderItem}
                style={{ marginTop: 10 }}
                
            />
        ):(
            
            <Text
                style={{ textAlign: 'center', color: 'grey', marginTop: 30, fontSize: 14, }}>
                No vehicles parked
            </Text>
        )}

        </View>
    );
};
export default ParkingSystem;