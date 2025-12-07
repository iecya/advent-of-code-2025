package org.example

import java.io.File

class InputParser {
    fun parseInput(filename: String): List<String> {
        return File(filename).readLines().toList()
    }
}