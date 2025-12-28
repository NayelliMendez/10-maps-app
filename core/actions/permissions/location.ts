import { PermissionStatus } from '@/infrastructure/interface/location';
import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';

export const requestLocationPermission = async():Promise<PermissionStatus> => {

    const {status} = await Location.requestForegroundPermissionsAsync();

    if(status !== 'granted'){
        if(status === 'denied'){
            manualPermissionRequest();
        }
        return PermissionStatus.DENIED;
    }
    return PermissionStatus.GRANTED
}

export const checkLocationPermission = async() => {

    const {status} = await Location.getForegroundPermissionsAsync();

    switch (status) {
        case 'granted':  
          return PermissionStatus.GRANTED;
          case 'denied':  
          return PermissionStatus.DENIED;
        default:
           return PermissionStatus.UNDETERMINED
    }

}

const manualPermissionRequest = async() => {
    //Lanzar los ajustes de la aplicación
    Alert.alert( 
        'Permiso de ubicación necesarion',
        'Para continuar debe de habilitar los permisos de ajuste de nuestra app',
        [
            {
                text: 'Abrir ajustes',
                onPress: () => {
                    Linking.openSettings();
                }
            },
            {
                text: 'Cancel',
                style: 'destructive',
            },
        ]
    )
}