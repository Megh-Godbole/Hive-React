import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        paddingTop: 50, 
        backgroundColor: '#fff'
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center'
    },
    groupItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#ddd'
    },
    groupName: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    memberText: {
        fontSize: 12,
        color: '#666',
        marginTop: 4
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20
    },
    addButton: {
        backgroundColor: '#4CAF50',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalContent: {
        backgroundColor: 'white',
        margin: 20,
        borderRadius: 10,
        padding: 20
    },
    input: {
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        marginBottom: 10
    },
    modalButton: {
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 6,
        marginTop: 5
    },
    modalButtonText: {
        color: 'white',
        textAlign: 'center'
    },
    modalLabel: {
        fontWeight: 'bold',
        marginBottom: 4
    },
    userSelect: {
        paddingVertical: 6,
        paddingHorizontal: 8,
        backgroundColor: '#f1f1f1',
        marginBottom: 4,
        borderRadius: 6,
        marginHorizontal: 10,
        color: '#333'
    }
});

export default styles;
