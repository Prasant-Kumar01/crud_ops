import React, { useEffect, useState } from "react";

import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
    Alert,
} from "react-native";

import api from "../services/api";


type Book = {
    _id: string;
    title: string;
    author: string;
    isbn: string;
    category: string;
    publishedYear: number;
    quantity: number;
    availableQuantity: number;
};


export default function HomeScreen() {

    const [books, setBooks] = useState<Book[]>([]);

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [isbn, setIsbn] = useState("");
    const [category, setCategory] = useState("");
    const [publishedYear, setPublishedYear] = useState("");
    const [quantity, setQuantity] = useState("");

    const [editingId, setEditingId] =
        useState<string | null>(null);


    // ============================
    // GET BOOKS
    // ============================

    const getBooks = async () => {

        try {

            const response =
                await api.get("/books");

            setBooks(response.data.data);

        } catch (error) {

            console.error(
                "Failed to fetch books:",
                error
            );

            Alert.alert(
                "Error",
                "Failed to load books"
            );
        }
    };


    useEffect(() => {
        getBooks();
    }, []);


    // ============================
    // CLEAR FORM
    // ============================

    const clearForm = () => {

        setTitle("");
        setAuthor("");
        setIsbn("");
        setCategory("");
        setPublishedYear("");
        setQuantity("");

        setEditingId(null);
    };


    // ============================
    // ADD / UPDATE BOOK
    // ============================

    const saveBook = async () => {

        if (
            !title ||
            !author ||
            !isbn ||
            !category ||
            !publishedYear ||
            !quantity
        ) {

            Alert.alert(
                "Error",
                "Please fill all fields"
            );

            return;
        }


        const bookData = {

            title,

            author,

            isbn,

            category,

            publishedYear:
                Number(publishedYear),

            quantity:
                Number(quantity),

            availableQuantity:
                Number(quantity),
        };


        try {

            // UPDATE BOOK
            if (editingId) {

                const response =
                    await api.put(
                        `/books/${editingId}`,
                        bookData
                    );

                const updatedBook: Book =
                    response.data.data;


                setBooks(
                    (currentBooks) =>
                        currentBooks.map(
                            (book) =>
                                book._id === editingId
                                    ? updatedBook
                                    : book
                        )
                );


                Alert.alert(
                    "Success",
                    "Book updated successfully"
                );

            }

            // CREATE BOOK
            else {

                const response =
                    await api.post(
                        "/books",
                        bookData
                    );

                const newBook: Book =
                    response.data.data;


                setBooks(
                    (currentBooks) => [
                        ...currentBooks,
                        newBook,
                    ]
                );


                Alert.alert(
                    "Success",
                    "Book added successfully"
                );
            }


            clearForm();

        } catch (error: any) {

            console.error(
                "Failed to save book:",
                error
            );


            Alert.alert(
                "Error",
                error?.response?.data?.message ||
                "Failed to save book"
            );
        }
    };


    // ============================
    // EDIT BOOK
    // ============================

    const editBook = (book: Book) => {

        setEditingId(book._id);

        setTitle(book.title);

        setAuthor(book.author);

        setIsbn(book.isbn);

        setCategory(book.category);

        setPublishedYear(
            String(book.publishedYear)
        );

        setQuantity(
            String(book.quantity)
        );
    };


    // ============================
    // DELETE BOOK
    // ============================

    const deleteBook = async (
        id: string
    ) => {

        try {

            await api.delete(
                `/books/${id}`
            );


            setBooks(
                (currentBooks) =>
                    currentBooks.filter(
                        (book) =>
                            book._id !== id
                    )
            );


            Alert.alert(
                "Success",
                "Book deleted successfully"
            );

        } catch (error) {

            console.error(
                "Failed to delete book:",
                error
            );


            Alert.alert(
                "Error",
                "Failed to delete book"
            );
        }
    };


    // ============================
    // BOOK CARD
    // ============================

    const renderBook = ({
        item,
    }: {
        item: Book;
    }) => {

        return (

            <View style={styles.bookCard}>

                <Text style={styles.bookTitle}>
                    {item.title}
                </Text>


                <Text style={styles.bookText}>
                    Author: {item.author}
                </Text>


                <Text style={styles.bookText}>
                    ISBN: {item.isbn}
                </Text>


                <Text style={styles.bookText}>
                    Category: {item.category}
                </Text>


                <Text style={styles.bookText}>
                    Published Year:{" "}
                    {item.publishedYear}
                </Text>


                <Text style={styles.bookText}>
                    Quantity: {item.quantity}
                </Text>


                <Text style={styles.bookText}>
                    Available:{" "}
                    {item.availableQuantity}
                </Text>


                <View
                    style={styles.actionContainer}
                >

                    <Pressable
                        style={styles.editButton}
                        onPress={() =>
                            editBook(item)
                        }
                    >

                        <Text
                            style={styles.buttonText}
                        >
                            Edit
                        </Text>

                    </Pressable>


                    <Pressable
                        style={styles.deleteButton}
                        onPress={() =>
                            deleteBook(
                                item._id
                            )
                        }
                    >

                        <Text
                            style={styles.buttonText}
                        >
                            Delete
                        </Text>

                    </Pressable>

                </View>

            </View>
        );
    };


    // ============================
    // UI
    // ============================

    const renderHeader = () => (

        <View>

            <Text style={styles.heading}>
                Library Management System
            </Text>


            <Text style={styles.subHeading}>
                Book Management
            </Text>


            {/* BOOK TITLE */}

            <TextInput
                style={styles.input}
                placeholder="Book Title"
                value={title}
                onChangeText={setTitle}
            />


            {/* AUTHOR */}

            <TextInput
                style={styles.input}
                placeholder="Author"
                value={author}
                onChangeText={setAuthor}
            />


            {/* ISBN */}

            <TextInput
                style={styles.input}
                placeholder="ISBN"
                value={isbn}
                onChangeText={setIsbn}
            />


            {/* CATEGORY */}

            <TextInput
                style={styles.input}
                placeholder="Category"
                value={category}
                onChangeText={setCategory}
            />


            {/* YEAR */}

            <TextInput
                style={styles.input}
                placeholder="Published Year"
                value={publishedYear}
                onChangeText={
                    setPublishedYear
                }
                keyboardType="numeric"
            />


            {/* QUANTITY */}

            <TextInput
                style={styles.input}
                placeholder="Quantity"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
            />


            {/* ADD / UPDATE */}

            <Pressable
                style={styles.primaryButton}
                onPress={saveBook}
            >

                <Text style={styles.buttonText}>

                    {editingId
                        ? "Update Book"
                        : "Add Book"}

                </Text>

            </Pressable>


            {/* CANCEL */}

            {editingId && (

                <Pressable
                    style={styles.cancelButton}
                    onPress={clearForm}
                >

                    <Text
                        style={styles.cancelText}
                    >
                        Cancel
                    </Text>

                </Pressable>

            )}


            {/* BOOK COUNT */}

            <Text style={styles.listHeading}>
                Books ({books.length})
            </Text>

        </View>
    );


    return (

        <View style={styles.container}>

            {/* BOOK LIST */}

            <FlatList
                data={books}
                keyExtractor={(item) => item._id}
                renderItem={renderBook}
                showsVerticalScrollIndicator={true}
                style={styles.bookList}
                contentContainerStyle={styles.bookListContent}
                ListHeaderComponent={renderHeader()}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No books available.
                    </Text>
                }
            />

        </View>
    );
}


// ============================
// STYLES
// ============================

const styles = StyleSheet.create({

    container: {
    flex: 1,
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    backgroundColor: "#f5f5f5",
    minHeight: "100%",
},
bookList: {
    flex: 1,
},

bookListContent: {
    padding: 30,
},
    heading: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 5,
    },


    subHeading: {
        fontSize: 18,
        color: "#666",
        marginBottom: 20,
    },


    input: {
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#cccccc",
        borderRadius: 6,
        padding: 12,
        marginBottom: 10,
    },


    primaryButton: {
        backgroundColor: "#2563eb",
        padding: 14,
        borderRadius: 6,
        alignItems: "center",
        marginBottom: 10,
    },


    cancelButton: {
        backgroundColor: "#dddddd",
        padding: 12,
        borderRadius: 6,
        alignItems: "center",
        marginBottom: 10,
    },


    cancelText: {
        fontWeight: "bold",
        color: "#333333",
    },


    buttonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },


    listHeading: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 15,
    },


    bookCard: {
        backgroundColor: "#ffffff",
        padding: 18,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#dddddd",
        marginBottom: 12,
    },


    bookTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
    },


    bookText: {
        color: "#555555",
        marginBottom: 4,
    },


    actionContainer: {
        flexDirection: "row",
        gap: 10,
        marginTop: 12,
    },


    editButton: {
        backgroundColor: "#2563eb",
        paddingVertical: 9,
        paddingHorizontal: 18,
        borderRadius: 5,
    },


    deleteButton: {
        backgroundColor: "#dc2626",
        paddingVertical: 9,
        paddingHorizontal: 18,
        borderRadius: 5,
    },


    emptyText: {
        textAlign: "center",
        color: "#777777",
        marginTop: 20,
    },});