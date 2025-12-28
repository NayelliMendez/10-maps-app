import { PermissionStatus } from '@/infrastructure/interface/location'
import { router } from 'expo-router'
import { PropsWithChildren, useEffect } from 'react'
import { AppState } from 'react-native'
import { usePermissionsStore } from '../store/usePermissions'


//Agregar en el layout que envueva todo tu archivo
const PermissionsCheckerProvider = ({children} : PropsWithChildren) => {

    const {locationStatus, checkLocationPermission} = usePermissionsStore()

    useEffect(() => {
     if(locationStatus === PermissionStatus.GRANTED){
        router.replace('/map')
     } else if(locationStatus !== PermissionStatus.CHECKING){
        router.replace('/permissions');
     }
    }, [locationStatus])
    

    useEffect(() => {
     checkLocationPermission ();
    }, [])
    
    useEffect(() => {
      const subscription = AppState.addEventListener('change', (nextAppState) => {
         //Para saber si se realizo algun cambio desde los settings
        if(nextAppState === 'active') {
         checkLocationPermission();
        }
      })

      return () => {
         subscription.remove()
      }
    }, [])
    

    //Estar pendiente cuando el estado de la aplicación cambia

  return<>{children}</>
}

export default PermissionsCheckerProvider