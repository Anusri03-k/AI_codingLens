import { useEffect, useMemo, useState } from 'react'
import Editor from '@monaco-editor/react'
import './App.css'
import { questionBatchExtra100 } from './questionBatchExtra100.js'
import { questionBatchExtra100B } from './questionBatchExtra100B.js'

const topics = [
  'Arrays', 'Strings', 'Searching', 'Sorting', 'Linked List',
  'Stack', 'Queue', 'Hashing', 'Recursion', 'Math',
]

const questionTitles = [
  ['Two Sum', 'Arrays', 'Easy'],
  ['Reverse Array', 'Arrays', 'Easy'],
  ['Move Zeroes', 'Arrays', 'Easy'],
  ['Remove Duplicates from Sorted Array', 'Arrays', 'Easy'],
  ['Best Time to Buy and Sell Stock', 'Arrays', 'Easy'],
  ['Maximum Subarray', 'Arrays', 'Intermediate'],
  ['Product of Array Except Self', 'Arrays', 'Intermediate'],
  ['Contains Duplicate', 'Arrays', 'Easy'],
  ['Rotate Array', 'Arrays', 'Intermediate'],
  ['Merge Sorted Array', 'Arrays', 'Easy'],
  ['Find the Missing Number', 'Arrays', 'Easy'],
  ['Find the Duplicate Number', 'Arrays', 'Intermediate'],
  ['Majority Element', 'Arrays', 'Easy'],
  ['Intersection of Two Arrays', 'Arrays', 'Easy'],
  ['Subarray Sum Equals K', 'Arrays', 'Hard'],
  ['Maximum Product Subarray', 'Arrays', 'Intermediate'],
  ['Container With Most Water', 'Arrays', 'Intermediate'],
  ['Trapping Rain Water', 'Arrays', 'Hard'],
  ['Three Sum', 'Arrays', 'Intermediate'],
  ['Longest Consecutive Sequence', 'Arrays', 'Intermediate'],

  ['Reverse String', 'Strings', 'Easy'],
  ['Valid Palindrome', 'Strings', 'Easy'],
  ['Valid Anagram', 'Strings', 'Easy'],
  ['First Unique Character', 'Strings', 'Easy'],
  ['Longest Common Prefix', 'Strings', 'Easy'],
  ['Reverse Words in a String', 'Strings', 'Intermediate'],
  ['String Compression', 'Strings', 'Intermediate'],
  ['Is Subsequence', 'Strings', 'Easy'],
  ['Longest Substring Without Repeating Characters', 'Strings', 'Intermediate'],
  ['Group Anagrams', 'Strings', 'Intermediate'],
  ['Find the Index of the First Occurrence', 'Strings', 'Easy'],
  ['Roman to Integer', 'Strings', 'Easy'],
  ['Integer to Roman', 'Strings', 'Intermediate'],
  ['Implement strStr', 'Strings', 'Easy'],
  ['Longest Palindromic Substring', 'Strings', 'Hard'],
  ['Count and Say', 'Strings', 'Intermediate'],
  ['Add Binary', 'Strings', 'Easy'],
  ['Multiply Strings', 'Strings', 'Intermediate'],
  ['Isomorphic Strings', 'Strings', 'Easy'],
  ['Word Pattern', 'Strings', 'Easy'],

  ['Binary Search', 'Searching', 'Easy'],
  ['Search Insert Position', 'Searching', 'Easy'],
  ['First and Last Position', 'Searching', 'Intermediate'],
  ['Search in Rotated Sorted Array', 'Searching', 'Intermediate'],
  ['Find Minimum in Rotated Sorted Array', 'Searching', 'Intermediate'],
  ['Search a 2D Matrix', 'Searching', 'Intermediate'],
  ['Find Peak Element', 'Searching', 'Intermediate'],
  ['Sqrt(x)', 'Searching', 'Easy'],
  ['Guess Number Higher or Lower', 'Searching', 'Easy'],
  ['Median of Two Sorted Arrays', 'Searching', 'Hard'],

  ['Bubble Sort', 'Sorting', 'Easy'],
  ['Selection Sort', 'Sorting', 'Easy'],
  ['Insertion Sort', 'Sorting', 'Easy'],
  ['Merge Sort', 'Sorting', 'Intermediate'],
  ['Quick Sort', 'Sorting', 'Intermediate'],
  ['Sort Colors', 'Sorting', 'Intermediate'],
  ['Kth Largest Element', 'Sorting', 'Intermediate'],
  ['Largest Number', 'Sorting', 'Intermediate'],
  ['Count Inversions', 'Sorting', 'Hard'],
  ['Merge Intervals', 'Sorting', 'Intermediate'],

  ['Reverse Linked List', 'Linked List', 'Easy'],
  ['Middle of the Linked List', 'Linked List', 'Easy'],
  ['Linked List Cycle', 'Linked List', 'Easy'],
  ['Linked List Cycle II', 'Linked List', 'Intermediate'],
  ['Merge Two Sorted Lists', 'Linked List', 'Easy'],
  ['Remove Nth Node From End', 'Linked List', 'Intermediate'],
  ['Palindrome Linked List', 'Linked List', 'Easy'],
  ['Add Two Numbers', 'Linked List', 'Intermediate'],
  ['Remove Linked List Elements', 'Linked List', 'Easy'],
  ['Intersection of Two Linked Lists', 'Linked List', 'Easy'],

  ['Valid Parentheses', 'Stack', 'Easy'],
  ['Min Stack', 'Stack', 'Intermediate'],
  ['Implement Stack Using Queues', 'Stack', 'Easy'],
  ['Evaluate Reverse Polish Notation', 'Stack', 'Intermediate'],
  ['Daily Temperatures', 'Stack', 'Intermediate'],
  ['Next Greater Element', 'Stack', 'Easy'],
  ['Largest Rectangle in Histogram', 'Stack', 'Hard'],
  ['Remove Adjacent Duplicates', 'Stack', 'Easy'],
  ['Asteroid Collision', 'Stack', 'Intermediate'],
  ['Basic Calculator', 'Stack', 'Hard'],

  ['Implement Queue Using Stacks', 'Queue', 'Easy'],
  ['Number of Recent Calls', 'Queue', 'Easy'],
  ['First Negative Number in Every Window', 'Queue', 'Intermediate'],
  ['Sliding Window Maximum', 'Queue', 'Hard'],
  ['Rotting Oranges', 'Queue', 'Intermediate'],
  ['Binary Tree Level Order Traversal', 'Queue', 'Intermediate'],
  ['Generate Binary Numbers', 'Queue', 'Easy'],
  ['Circular Queue', 'Queue', 'Intermediate'],
  ['Design Hit Counter', 'Queue', 'Intermediate'],
  ['Shortest Path in Binary Matrix', 'Queue', 'Hard'],

  ['Contains Duplicate', 'Hashing', 'Easy'],
  ['Two Sum Using HashMap', 'Hashing', 'Easy'],
  ['Happy Number', 'Hashing', 'Easy'],
  ['Longest Palindrome', 'Hashing', 'Easy'],
  ['Top K Frequent Elements', 'Hashing', 'Intermediate'],
  ['Longest Subarray with Sum K', 'Hashing', 'Intermediate'],
  ['Subarray Sum Equals K', 'Hashing', 'Hard'],
  ['Isomorphic Strings Using Map', 'Hashing', 'Easy'],
  ['4Sum II', 'Hashing', 'Intermediate'],
  ['Design HashMap', 'Hashing', 'Intermediate'],

  ['Fibonacci Number', 'Recursion', 'Easy'],
  ['Power of Two', 'Recursion', 'Easy'],
  ['Pow(x, n)', 'Recursion', 'Intermediate'],
  ['Generate Parentheses', 'Recursion', 'Intermediate'],
  ['Subsets', 'Recursion', 'Intermediate'],
  ['Permutations', 'Recursion', 'Intermediate'],
  ['Combination Sum', 'Recursion', 'Intermediate'],
  ['N-Queens', 'Recursion', 'Hard'],
  ['Tower of Hanoi', 'Recursion', 'Intermediate'],
  ['Word Search', 'Recursion', 'Hard'],
]

// Keep the full library visible while giving each challenge a concrete goal
// instead of the previous repeated placeholder description.
const questionGoals = {
  'Two Sum': 'Given an integer array and a target, find the two distinct indices whose values add up to the target.',
  'Reverse Array': 'Read an integer array and print its elements in reverse order.',
  'Move Zeroes': 'Move every zero to the end of the array while preserving the order of the non-zero values.',
  'Remove Duplicates from Sorted Array': 'Remove repeated values from a sorted array in place and report the number of unique values.',
  'Best Time to Buy and Sell Stock': 'Choose one day to buy and a later day to sell to maximize the price difference; return zero if no profit is possible.',
  'Maximum Subarray': 'Find the contiguous subarray with the largest sum and return that sum.',
  'Product of Array Except Self': 'For each position, return the product of every array value except the value at that position.',
  'Contains Duplicate': 'Determine whether any value appears at least twice in the input array.',
  'Rotate Array': 'Rotate the array to the right by the requested number of positions.',
  'Merge Sorted Array': 'Merge two sorted arrays into one sorted result.',
  'Find the Missing Number': 'Given distinct values from the range zero through n, find the one missing value.',
  'Find the Duplicate Number': 'Find the repeated value in an array containing n + 1 values from one through n.',
  'Majority Element': 'Find the value that appears more than half the time in the array.',
  'Intersection of Two Arrays': 'Return the distinct values that appear in both arrays in ascending order.',
  'Subarray Sum Equals K': 'Count contiguous subarrays whose values add up to the target k.',
  'Maximum Product Subarray': 'Find the contiguous subarray whose product is greatest.',
  'Container With Most Water': 'Choose two vertical lines that hold the greatest possible amount of water.',
  'Trapping Rain Water': 'Compute how much rain water can be trapped between the elevation bars.',
  'Three Sum': 'Find all distinct triples whose values sum to zero; print the triples in ascending order.',
  'Longest Consecutive Sequence': 'Find the length of the longest run of consecutive values, regardless of input order.',
  'Reverse String': 'Reverse the characters of the given string.',
  'Valid Palindrome': 'Check whether the text reads the same forward and backward after ignoring punctuation and letter case.',
  'Valid Anagram': 'Check whether two strings contain the same characters with the same frequencies.',
  'First Unique Character': 'Return the index of the first character that occurs only once, or -1 if none exists.',
  'Longest Common Prefix': 'Find the longest prefix shared by every string in the input.',
  'Reverse Words in a String': 'Reverse the order of words and normalize spaces between them.',
  'String Compression': 'Compress consecutive repeated characters and return the compressed length.',
  'Is Subsequence': 'Check whether one string appears in another in the same character order, with gaps allowed.',
  'Longest Substring Without Repeating Characters': 'Find the length of the longest substring with no repeated characters.',
  'Group Anagrams': 'Group together words that contain the same letters with the same frequencies.',
  'Find the Index of the First Occurrence': 'Return the first index where the pattern occurs in the text, or -1 if it does not occur.',
  'Roman to Integer': 'Convert a valid Roman numeral into its integer value.',
  'Integer to Roman': 'Convert an integer in the supported range into a Roman numeral.',
  'Implement strStr': 'Find the first index of a pattern in a string, returning -1 when it is absent.',
  'Longest Palindromic Substring': 'Return the longest contiguous substring that is a palindrome.',
  'Count and Say': 'Generate the nth term by describing the runs of digits in the previous term.',
  'Add Binary': 'Add two binary strings and return their binary sum.',
  'Multiply Strings': 'Multiply two non-negative integers represented as strings without converting them to built-in big integers.',
  'Isomorphic Strings': 'Check whether characters in one string can be consistently mapped one-to-one to characters in another.',
  'Word Pattern': 'Check whether a pattern of letters maps bijectively to the words in a sentence.',
  'Binary Search': 'Find the target in a sorted array in logarithmic time and return its index, or -1.',
  'Search Insert Position': 'Return the index where the target is found or should be inserted to keep the array sorted.',
  'First and Last Position': 'Find the first and last index of a target in a sorted array, or return -1 for both.',
  'Search in Rotated Sorted Array': 'Search a rotated sorted array in logarithmic time and return the target index or -1.',
  'Find Minimum in Rotated Sorted Array': 'Find the smallest value in a rotated sorted array in logarithmic time.',
  'Search a 2D Matrix': 'Search for a target in a matrix whose rows and columns follow sorted-order rules.',
  'Find Peak Element': 'Return an index whose value is greater than its neighboring values.',
  'Sqrt(x)': 'Return the integer square root of a non-negative integer, rounding down.',
  'Guess Number Higher or Lower': 'Read the upper limit and hidden number, then find and print the hidden number using binary search.',
  'Median of Two Sorted Arrays': 'Find the median of two sorted arrays in logarithmic time.',
  'Bubble Sort': 'Sort the input values in ascending order using repeated adjacent swaps.',
  'Selection Sort': 'Sort the input values by repeatedly selecting the smallest remaining value.',
  'Insertion Sort': 'Sort the input values by inserting each next value into its correct position in the sorted prefix.',
  'Merge Sort': 'Sort the input values using recursive splitting and merging.',
  'Quick Sort': 'Sort the input values using partitioning around a pivot.',
  'Sort Colors': 'Sort an array containing only zero, one, and two in place.',
  'Kth Largest Element': 'Find the kth largest value in an unsorted array.',
  'Largest Number': 'Arrange the non-negative integers to form the largest possible concatenated number.',
  'Count Inversions': 'Count pairs of indices i < j where the earlier value is greater than the later value.',
  'Merge Intervals': 'Combine all overlapping intervals and print the merged start/end pairs in ascending order.',
  'Reverse Linked List': 'Reverse the links of a singly linked list and return its new head.',
  'Middle of the Linked List': 'Return the middle node of a singly linked list; for an even length, choose the second middle.',
  'Linked List Cycle': 'Determine whether following the next pointers can revisit a node.',
  'Linked List Cycle II': 'Return the node where a linked-list cycle begins, or null when there is no cycle.',
  'Merge Two Sorted Lists': 'Merge two sorted linked lists into one sorted linked list.',
  'Remove Nth Node From End': 'Remove the nth node from the end of a singly linked list.',
  'Palindrome Linked List': 'Determine whether the linked-list values read the same in both directions.',
  'Add Two Numbers': 'Add two numbers whose digits are stored in reverse order in linked lists.',
  'Remove Linked List Elements': 'Remove every linked-list node whose value equals the target.',
  'Intersection of Two Linked Lists': 'Read each list’s prefix, then a shared-tail length and its values. Build both lists with that same tail and print the first shared node’s value, or -1.',
  'Valid Parentheses': 'Check that each opening bracket is closed by the correct type in the correct order.',
  'Min Stack': 'Read push, pop, top, and getMin commands; print query results while tracking the minimum efficiently.',
  'Implement Stack Using Queues': 'Read stack commands (push, pop, top, empty) and print results for pop, top, and empty.',
  'Evaluate Reverse Polish Notation': 'Evaluate an arithmetic expression written in postfix notation.',
  'Daily Temperatures': 'For each day, find how many days later a warmer temperature occurs, or zero.',
  'Next Greater Element': 'For each array position, print the first greater value to its right, or -1 if none exists.',
  'Largest Rectangle in Histogram': 'Find the largest rectangle that can fit under the histogram bars.',
  'Remove Adjacent Duplicates': 'Remove neighboring equal characters repeatedly until no such pair remains.',
  'Asteroid Collision': 'Simulate asteroid collisions; equal-sized opposing asteroids destroy each other.',
  'Basic Calculator': 'Evaluate a parenthesized expression containing integers, addition, subtraction, and spaces.',
  'Implement Queue Using Stacks': 'Read queue commands (push, pop, peek, empty) and print results for pop, peek, and empty.',
  'Number of Recent Calls': 'Read timestamps in order and print how many calls fall in the latest 3000 time units after each timestamp.',
  'First Negative Number in Every Window': 'For each fixed-size sliding window, report its first negative value or zero.',
  'Sliding Window Maximum': 'Return the maximum value for every contiguous window of the requested size.',
  'Rotting Oranges': 'Find the minutes required for rot to spread to every reachable fresh orange, or -1.',
  'Binary Tree Level Order Traversal': 'Return the tree values grouped by depth from left to right.',
  'Generate Binary Numbers': 'Generate the first n positive binary numbers in increasing order.',
  'Circular Queue': 'Read capacity and queue commands (enQueue, deQueue, Front, Rear, isEmpty); print each command result.',
  'Design Hit Counter': 'Process hit and getHits timestamp commands; print the hit count in the latest 300 seconds for each query.',
  'Shortest Path in Binary Matrix': 'Find the shortest clear path from the top-left to bottom-right cell, or -1.',
  'Two Sum Using HashMap': 'Use a hash map to find the two indices whose values add to a target.',
  'Happy Number': 'Repeatedly replace a number with the sum of its squared digits and detect whether it reaches one.',
  'Longest Palindrome': 'Compute the longest palindrome length that can be built from the given characters.',
  'Top K Frequent Elements': 'Return the k most frequent values in ascending order (use frequency to choose them).',
  'Longest Subarray with Sum K': 'Find the longest contiguous subarray whose values sum to k.',
  'Isomorphic Strings Using Map': 'Use mappings to determine whether the two strings are isomorphic.',
  '4Sum II': 'Count index combinations across four arrays whose values add to zero.',
  'Design HashMap': 'Process put, get, and remove commands for an integer-key map; print each get result and use -1 for a missing key.',
  'Fibonacci Number': 'Return the nth Fibonacci number using the defined zero-based sequence.',
  'Power of Two': 'Determine whether an integer is a positive power of two.',
  'Pow(x, n)': 'Compute x raised to integer exponent n efficiently, including negative exponents.',
  'Generate Parentheses': 'Generate every well-formed parentheses string containing n pairs.',
  'Subsets': 'Generate every subset of the input values and print the total number of subsets.',
  'Permutations': 'Generate every ordering of the distinct input values and print the total number of permutations.',
  'Combination Sum': 'Count unique combinations of candidate values that sum to the target; values may be reused.',
  'N-Queens': 'Count the ways to place n queens on an n by n board so that no two queens attack each other.',
  'Tower of Hanoi': 'Compute the minimum number of moves needed to transfer all disks without placing a larger disk on a smaller one.',
  'Word Search': 'Determine whether a word can be traced through adjacent cells without reusing a cell.',
}

// Sample I/O follows the same console format used by CodeExecutionController.
const questionSamples = {
  'Two Sum': ['4\n2 7 11 15\n9', '0 1'],
  'Two Sum Using HashMap': ['4\n2 7 11 15\n9', '0 1'],
  'Reverse Array': ['5\n1 2 3 4 5', '5 4 3 2 1'],
  'Find the Missing Number': ['5\n3 0 1 4 2', '5'],
  'Move Zeroes': ['5\n0 1 0 3 12', '1 3 12 0 0'],
  'Remove Duplicates from Sorted Array': ['5\n1 1 2 2 3', '3'],
  'Best Time to Buy and Sell Stock': ['6\n7 1 5 3 6 4', '5'],
  'Maximum Subarray': ['9\n-2 1 -3 4 -1 2 1 -5 4', '6'],
  'Product of Array Except Self': ['4\n1 2 3 4', '24 12 8 6'],
  'Contains Duplicate': ['4\n1 2 3 1', 'true'],
  'Rotate Array': ['7\n1 2 3 4 5 6 7\n3', '5 6 7 1 2 3 4'],
  'Merge Sorted Array': ['3\n1 2 4\n3\n1 3 4', '1 1 2 3 4 4'],
  'Find the Duplicate Number': ['5\n1 3 4 2 2', '2'],
  'Majority Element': ['3\n3 2 3', '3'],
  'Intersection of Two Arrays': ['4\n1 2 2 1\n2\n2 2', '2'],
  'Subarray Sum Equals K': ['3\n1 1 1\n2', '2'],
  'Maximum Product Subarray': ['4\n2 3 -2 4', '6'],
  'Container With Most Water': ['9\n1 8 6 2 5 4 8 3 7', '49'],
  'Trapping Rain Water': ['12\n0 1 0 2 1 0 1 3 2 1 2 1', '6'],
  'Longest Consecutive Sequence': ['6\n100 4 200 1 3 2', '4'],
  'Reverse String': ['hello', 'olleh'],
  'Valid Palindrome': ['racecar', 'true'],
  'Valid Anagram': ['anagram nagaram', 'true'],
  'First Unique Character': ['leetcode', '0'],
  'Longest Common Prefix': ['3\nflower flow flight', 'fl'],
  'Reverse Words in a String': ['the sky is blue', 'blue is sky the'],
  'String Compression': ['aabbccc', '6'],
  'Is Subsequence': ['abc ahbgdc', 'true'],
  'Longest Substring Without Repeating Characters': ['abcabcbb', '3'],
  'Find the Index of the First Occurrence': ['sadbutsad sad', '0'],
  'Roman to Integer': ['MCMXCIV', '1994'],
  'Integer to Roman': ['1994', 'MCMXCIV'],
  'Implement strStr': ['hello ll', '2'],
  'Longest Palindromic Substring': ['cbbd', 'bb'],
  'Count and Say': ['4', '1211'],
  'Add Binary': ['11 1', '100'],
  'Multiply Strings': ['123 456', '56088'],
  'Isomorphic Strings': ['egg add', 'true'],
  'Isomorphic Strings Using Map': ['egg add', 'true'],
  'Word Pattern': ['abba dog cat cat dog', 'true'],
  'Binary Search': ['6\n-1 0 3 5 9 12\n9', '4'],
  'Search Insert Position': ['4\n1 3 5 6\n5', '2'],
  'First and Last Position': ['6\n5 7 7 8 8 10\n8', '3 4'],
  'Search in Rotated Sorted Array': ['7\n4 5 6 7 0 1 2\n0', '4'],
  'Find Minimum in Rotated Sorted Array': ['5\n3 4 5 1 2', '1'],
  'Sqrt(x)': ['8', '2'],
  'Median of Two Sorted Arrays': ['2\n1 3\n1\n2', '2.0'],
  'Bubble Sort': ['5\n5 1 4 2 8', '1 2 4 5 8'],
  'Selection Sort': ['5\n5 1 4 2 8', '1 2 4 5 8'],
  'Insertion Sort': ['5\n5 1 4 2 8', '1 2 4 5 8'],
  'Merge Sort': ['5\n5 1 4 2 8', '1 2 4 5 8'],
  'Quick Sort': ['5\n5 1 4 2 8', '1 2 4 5 8'],
  'Sort Colors': ['6\n2 0 2 1 1 0', '0 0 1 1 2 2'],
  'Kth Largest Element': ['6\n3 2 1 5 6 4\n2', '5'],
  'Count Inversions': ['5\n2 4 1 3 5', '3'],
  'Largest Number': ['5\n3 30 34 5 9', '9534330'],
  'Find Peak Element': ['4\n1 2 3 1', '2'],
  'Search a 2D Matrix': ['3 4\n1 3 5 7\n10 11 16 20\n23 30 34 60\n3', 'true'],
  'Guess Number Higher or Lower': ['10 6', '6'],
  'Merge Intervals': ['4\n1 3\n2 6\n8 10\n15 18', '1 6 8 10 15 18'],
  'Valid Parentheses': ['()[]{}', 'true'],
  'Evaluate Reverse Polish Notation': ['2 1 + 3 *', '9'],
  'Daily Temperatures': ['8\n73 74 75 71 69 72 76 73', '1 1 4 2 1 1 0 0'],
  'Largest Rectangle in Histogram': ['6\n2 1 5 6 2 3', '10'],
  'Remove Adjacent Duplicates': ['abbaca', 'ca'],
  'Asteroid Collision': ['3\n5 10 -5', '5 10'],
  'Basic Calculator': ['1 + 1', '2'],
  'Generate Binary Numbers': ['5', '1 10 11 100 101'],
  'Sliding Window Maximum': ['8\n1 3 -1 -3 5 3 6 7\n3', '3 3 5 5 6 7'],
  'First Negative Number in Every Window': ['8\n12 -1 -7 8 -15 30 16 28\n3', '-1 -1 -7 -15 -15 0'],
  'Fibonacci Number': ['10', '55'],
  'Power of Two': ['16', 'true'],
  'Pow(x, n)': ['2 10', '1024.0'],
  'Generate Parentheses': ['2', '(()) ()()'],
  'Happy Number': ['19', 'true'],
  'Reverse Linked List': ['5\n1 2 3 4 5', '5 4 3 2 1'],
  'Middle of the Linked List': ['5\n1 2 3 4 5', '3'],
  'Linked List Cycle': ['4\n3 2 0 -4\n1', 'true'],
  'Linked List Cycle II': ['4\n3 2 0 -4\n1', '1'],
  'Merge Two Sorted Lists': ['3\n1 2 4\n3\n1 3 4', '1 1 2 3 4 4'],
  'Remove Nth Node From End': ['5\n1 2 3 4 5\n2', '1 2 3 5'],
  'Palindrome Linked List': ['4\n1 2 2 1', 'true'],
  'Add Two Numbers': ['3\n2 4 3\n3\n5 6 4', '7 0 8'],
  'Remove Linked List Elements': ['6\n1 2 6 3 4 5\n6', '1 2 3 4 5'],
  'Next Greater Element': ['4\n4 5 2 25', '5 25 25 -1'],
  'Number of Recent Calls': ['5\n1 100 3001 3002 6000', '1 2 3 3 3'],
  'Longest Palindrome': ['abccccdd', '7'],
  'Longest Subarray with Sum K': ['6\n10 5 2 7 1 9\n15', '4'],
  'Three Sum': ['6\n-1 0 1 2 -1 -4', '-1 -1 2 -1 0 1'],
  'Group Anagrams': ['2\nab ba', 'ab ba'],
  'Intersection of Two Linked Lists': ['2\n1 2\n1\n9\n2\n8 10', '8'],
  'Min Stack': ['6\npush 3\npush -2\ntop\ngetMin\npop\ngetMin', '-2 -2 3'],
  'Implement Stack Using Queues': ['6\npush 1\npush 2\ntop\npop\ntop\nempty', '2 2 1 false'],
  'Implement Queue Using Stacks': ['6\npush 1\npush 2\npeek\npop\npeek\nempty', '1 1 2 false'],
  'Rotting Oranges': ['3 3\n2 1 1\n1 1 0\n0 1 1', '4'],
  'Binary Tree Level Order Traversal': ['7\n3 9 20 -1 -1 15 7', '3 9 20 15 7'],
  'Circular Queue': ['3 7\nenQueue 1\nenQueue 2\nRear\nFront\ndeQueue\nFront\nisEmpty', '2 1 true 2 false'],
  'Design Hit Counter': ['7\nhit 1\nhit 2\nhit 3\ngetHits 4\nhit 300\ngetHits 300\ngetHits 301', '3 4 3'],
  'Shortest Path in Binary Matrix': ['3\n0 0 0\n1 1 0\n1 1 0', '4'],
  'Top K Frequent Elements': ['6\n1 1 1 2 2 3\n2', '1 2'],
  '4Sum II': ['2\n1 2\n-2 -1\n-1 2\n0 2', '2'],
  'Design HashMap': ['6\nput 1 10\nget 1\nget 2\nput 2 20\nremove 1\nget 1', '10 -1 -1'],
  'Subsets': ['1\n5', '2'],
  'Permutations': ['1\n5', '1'],
  'Combination Sum': ['1\n2\n2', '1'],
  'N-Queens': ['4', '2'],
  'Tower of Hanoi': ['3', '7'],
  'Word Search': ['3 4\nA B C E\nS F C S\nA D E E\nABCCED', 'true'],
}

const catalogQuestion = (title, topic, description, hint, tests, difficulty = 'Easy') => ({
  title,
  topic,
  difficulty,
  description,
  hint,
  tests: tests.map(([input, expectedOutput]) => ({ input, expectedOutput })),
})

const questionBatch50 = [
  catalogQuestion('Count Positive Numbers', 'Arrays', 'Read n integers and print how many are greater than zero.', 'Check each number against zero and increase a counter only for positive values.', [['5\n-1 0 2 3 -4\n', '2'], ['4\n1 2 3 4\n', '4'], ['3\n0 -1 -2\n', '0']]),
  catalogQuestion('Count Negative Numbers', 'Arrays', 'Read n integers and print how many are less than zero.', 'A negative value is strictly less than zero; zero does not count.', [['5\n-1 0 2 3 -4\n', '2'], ['3\n-5 -2 -1\n', '3'], ['2\n0 4\n', '0']]),
  catalogQuestion('Find Minimum Value', 'Arrays', 'Read n integers and print the smallest value. n is at least 1.', 'Initialize the minimum from the first array element, then compare the rest.', [['5\n4 -2 8 1 0\n', '-2'], ['3\n9 7 5\n', '5'], ['1\n42\n', '42']]),
  catalogQuestion('Count Target Occurrences', 'Arrays', 'Read n, then n integers and a target. Print how many times the target appears.', 'Compare every array value with the target and count all matches.', [['6\n2 1 2 3 2 4\n2\n', '3'], ['4\n1 3 5 7\n4\n', '0'], ['1\n9\n9\n', '1']]),
  catalogQuestion('Last Index of Target', 'Arrays', 'Read n, n integers, and a target. Print its last index, or -1 if it is absent.', 'Keep updating the answer whenever a match is found; later matches have larger indices.', [['6\n2 1 2 3 2 4\n2\n', '4'], ['4\n1 3 5 7\n4\n', '-1'], ['3\n8 8 8\n8\n', '2']]),
  catalogQuestion('Check Array Sorted', 'Arrays', 'Read n integers and print true if they are in non-decreasing order, otherwise false.', 'Compare each value with the value immediately before it. Equal neighbors are allowed.', [['5\n1 2 2 4 9\n', 'true'], ['4\n1 5 3 7\n', 'false'], ['1\n6\n', 'true']]),
  catalogQuestion('Sum of Even Elements', 'Arrays', 'Read n integers and print the sum of the even values.', 'A value is even when value % 2 equals zero; include negative even values too.', [['5\n1 2 3 4 6\n', '12'], ['4\n-2 7 0 3\n', '-2'], ['3\n1 3 5\n', '0']]),
  catalogQuestion('Sum of Odd Elements', 'Arrays', 'Read n integers and print the sum of the odd values.', 'Odd integers have a non-zero remainder when divided by 2; add each odd value.', [['5\n1 2 3 4 6\n', '4'], ['4\n-2 7 0 3\n', '10'], ['3\n2 4 6\n', '0']]),
  catalogQuestion('Prefix Sum Array', 'Arrays', 'Read n integers and print the running sum at every index.', 'Each output is the current value plus the previous prefix sum.', [['5\n1 2 3 4 5\n', '1 3 6 10 15'], ['4\n2 -1 3 0\n', '2 1 4 4'], ['1\n7\n', '7']]),
  catalogQuestion('Rotate Array Left Once', 'Arrays', 'Read an array and move its first value to the end, preserving the order of the other values.', 'Save the first value before shifting the remaining elements left.', [['5\n1 2 3 4 5\n', '2 3 4 5 1'], ['3\n-1 0 8\n', '0 8 -1'], ['1\n42\n', '42']]),
  catalogQuestion('Adjacent Differences', 'Arrays', 'Read n integers and print arr[i + 1] - arr[i] for each neighboring pair.', 'There are n - 1 adjacent pairs, so the final accessed index is n - 1.', [['4\n2 5 1 8\n', '3 -4 7'], ['3\n-2 0 4\n', '2 4'], ['2\n9 3\n', '-6']]),
  catalogQuestion('Second Largest Distinct Value', 'Arrays', 'Read n integers and print the second-largest distinct value. Input always contains at least two distinct values.', 'Track the largest and second-largest distinct values; ignore duplicates of the largest.', [['6\n4 1 7 7 3 5\n', '5'], ['4\n-2 -5 -1 -3\n', '-2'], ['3\n8 2 5\n', '5']]),
  catalogQuestion('Second Smallest Distinct Value', 'Arrays', 'Read n integers and print the second-smallest distinct value. Input always contains at least two distinct values.', 'Track the smallest and second-smallest distinct values; repeated smallest values do not count twice.', [['6\n4 1 7 1 3 5\n', '3'], ['4\n-2 -5 -1 -3\n', '-3'], ['3\n8 2 5\n', '5']]),
  catalogQuestion('Index of Largest Value', 'Arrays', 'Read n integers and print the index of the largest value. If the maximum occurs more than once, print its first index.', 'Update the saved index only when a strictly larger value appears.', [['5\n4 9 2 9 1\n', '1'], ['4\n-8 -2 -10 -4\n', '1'], ['1\n42\n', '0']]),
  catalogQuestion('Count Distinct Values', 'Arrays', 'Read n integers and print the number of different values.', 'Count each value once even if it appears many times.', [['6\n1 2 1 3 2 4\n', '4'], ['4\n7 7 7 7\n', '1'], ['3\n-1 0 1\n', '3']]),
  catalogQuestion('Count Characters', 'Strings', 'Read one word and print its number of characters.', 'Use the String length; Java counts UTF-16 code units, and tests use basic English letters.', [['CodeLens\n', '8'], ['a\n', '1'], ['programming\n', '11']]),
  catalogQuestion('Count Words in a Sentence', 'Strings', 'Read one full line and print the number of space-separated words. Leading, trailing, or repeated spaces should not create extra words.', 'Trim the line first; an empty trimmed line has zero words.', [['CodeLens helps beginners\n', '3'], ['  learn   Java  \n', '2'], ['\n', '0']]),
  catalogQuestion('Count Digits in Text', 'Strings', 'Read one token and print how many characters are decimal digits.', 'Check each character with Character.isDigit.', [['a1b23\n', '3'], ['hello\n', '0'], ['2026\n', '4']]),
  catalogQuestion('Count Uppercase Letters', 'Strings', 'Read one token and print how many characters are uppercase English letters.', 'Use Character.isUpperCase for each character.', [['CodeLensAI\n', '4'], ['JAVA\n', '4'], ['hello\n', '0']]),
  catalogQuestion('Toggle Letter Case', 'Strings', 'Read one token and change each lowercase letter to uppercase and each uppercase letter to lowercase. Keep non-letters unchanged.', 'Use Character.isUpperCase and Character.toLowerCase/toUpperCase.', [['JaVa123\n', 'jAvA123'], ['HELLO\n', 'hello'], ['code\n', 'CODE']]),
  catalogQuestion('Remove Duplicate Characters', 'Strings', 'Read one word and print each character only at its first occurrence, preserving order.', 'Track characters already seen and append only new ones.', [['banana\n', 'ban'], ['aaaa\n', 'a'], ['CodeLens\n', 'CodeLns']]),
  catalogQuestion('Replace Spaces with Hyphens', 'Strings', 'Read a full line and replace every space with a hyphen.', 'Read the whole line with nextLine so spaces are not discarded.', [['code lens ai\n', 'code-lens-ai'], ['one\n', 'one'], ['a b  c\n', 'a-b--c']]),
  catalogQuestion('Compare Words Ignoring Case', 'Strings', 'Read two words and print true if they are equal when letter case is ignored.', 'String.equalsIgnoreCase compares text without considering capitalization.', [['Java JAVA\n', 'true'], ['Code Lens\n', 'false'], ['Hello hello\n', 'true']]),
  catalogQuestion('Count a Character', 'Strings', 'Read a word and a single character, then print how many times that character appears.', 'Compare each word character with the requested character.', [['banana a\n', '3'], ['hello l\n', '2'], ['code z\n', '0']]),
  catalogQuestion('Reverse Word Order', 'Strings', 'Read a full sentence and print its words in reverse order, separated by one space.', 'Split the trimmed sentence into words, then visit them from the last index to zero.', [['the sky is blue\n', 'blue is sky the'], ['hello world\n', 'world hello'], ['java\n', 'java']]),
  catalogQuestion('Palindrome Word Ignoring Case', 'Strings', 'Read one word and print true if it reads the same forward and backward, ignoring letter case.', 'Compare characters from both ends while moving toward the center.', [['Level\n', 'true'], ['hello\n', 'false'], ['a\n', 'true']]),
  catalogQuestion('Check Alphabetic Word', 'Strings', 'Read one token and print true if every character is an English letter from A to Z, otherwise false.', 'Check each character with Character.isLetter; the test data uses English letters.', [['CodeLens\n', 'true'], ['Hello1\n', 'false'], ['ABC\n', 'true']]),
  catalogQuestion('Sum from 1 to N', 'Math', 'Read a non-negative integer n and print 1 + 2 + ... + n. For n = 0, print 0.', 'Use a loop or the formula n * (n + 1) / 2.', [['5\n', '15'], ['0\n', '0'], ['100\n', '5050']]),
  catalogQuestion('Count Digits of a Number', 'Math', 'Read a non-negative integer and print how many decimal digits it has. Zero has one digit.', 'Repeatedly divide by 10; handle zero as a special one-digit value.', [['5382\n', '4'], ['0\n', '1'], ['100000\n', '6']]),
  catalogQuestion('Reverse a Number', 'Math', 'Read a non-negative integer and print its digits in reverse order. Leading zeroes in the reversed result are not printed.', 'Build the reversed number using the last digit (n % 10) and integer division by 10.', [['5382\n', '2835'], ['0\n', '0'], ['1200\n', '21']]),
  catalogQuestion('Even Number Check', 'Math', 'Read an integer and print true if it is even, otherwise false.', 'An integer is even when n % 2 equals zero.', [['8\n', 'true'], ['-3\n', 'false'], ['0\n', 'true']]),
  catalogQuestion('Iterative Fibonacci Value', 'Math', 'Read n and print the zero-based Fibonacci value F(n), where F(0)=0 and F(1)=1. n is at most 50.', 'Keep the previous two values and update them n times; use long for the result.', [['0\n', '0'], ['1\n', '1'], ['10\n', '55']]),
  catalogQuestion('Integer Power', 'Math', 'Read a base and a non-negative exponent. Print base raised to exponent. All test results fit in a signed 32-bit integer.', 'Start with result 1 and multiply by the base once per exponent step.', [['2 10\n', '1024'], ['5 0\n', '1'], ['3 4\n', '81']]),
  catalogQuestion('Least Common Multiple', 'Math', 'Read two positive integers and print their least common multiple. The result fits in a signed 32-bit integer.', 'Use lcm(a,b) = (a / gcd(a,b)) * b to reduce overflow risk.', [['12 18\n', '36'], ['7 13\n', '91'], ['4 10\n', '20']]),
  catalogQuestion('Leap Year Check', 'Math', 'Read a year and print true if it is a leap year, otherwise false.', 'A year is leap when divisible by 400, or divisible by 4 but not by 100.', [['2000\n', 'true'], ['1900\n', 'false'], ['2024\n', 'true']]),
  catalogQuestion('Armstrong Number Check', 'Math', 'Read a non-negative integer and print true if it equals the sum of each digit raised to the number of digits.', 'Count the digits first, then sum each digit raised to that count. Zero is an Armstrong number.', [['153\n', 'true'], ['9474\n', 'true'], ['123\n', 'false']]),
  catalogQuestion('Perfect Number Check', 'Math', 'Read a positive integer and print true if the sum of its positive proper divisors equals the number.', 'Add divisors smaller than n; do not include n itself.', [['28\n', 'true'], ['12\n', 'false'], ['1\n', 'false']]),
  catalogQuestion('Multiplication Table', 'Math', 'Read a positive integer n and print n multiplied by 1 through 10, separated by spaces.', 'Run a loop from 1 to 10 and print n * i each time.', [['3\n', '3 6 9 12 15 18 21 24 27 30'], ['1\n', '1 2 3 4 5 6 7 8 9 10'], ['2\n', '2 4 6 8 10 12 14 16 18 20']]),
  catalogQuestion('Maximum of Three Numbers', 'Math', 'Read three integers and print the largest.', 'Start with one value as the maximum and compare the other two.', [['4 9 2\n', '9'], ['-3 -1 -8\n', '-1'], ['5 5 2\n', '5']]),
  catalogQuestion('Celsius to Fahrenheit', 'Math', 'Read a Celsius temperature and print Fahrenheit using F = C * 9 / 5 + 32. Decimal output is accepted.', 'Use floating-point arithmetic so division by 5 is not truncated.', [['0\n', '32'], ['37\n', '98.6'], ['-40\n', '-40']]),
  catalogQuestion('Sum of Multiples of Three', 'Math', 'Read a non-negative integer n and print the sum of positive multiples of 3 that are at most n.', 'Visit 3, 6, 9, and so on while the value is no greater than n.', [['10\n', '18'], ['2\n', '0'], ['15\n', '45']]),
  catalogQuestion('Power of Two Check', 'Math', 'Read an integer and print true if it is a positive power of two, otherwise false.', 'A positive power of two has exactly one set bit; zero and negative values are false.', [['16\n', 'true'], ['1\n', 'true'], ['0\n', 'false']]),
  catalogQuestion('Decimal to Binary', 'Math', 'Read a non-negative integer and print its binary representation without leading zeroes. Print 0 for input zero.', 'Repeatedly divide by 2 and collect remainders, then reverse their order.', [['10\n', '1010'], ['0\n', '0'], ['31\n', '11111']]),
  catalogQuestion('First Index Greater Than Target', 'Searching', 'Read a sorted array and a target. Print the first index whose value is greater than the target, or -1 if none exists.', 'Scan from the beginning and stop at the first value strictly greater than target.', [['5\n1 3 3 7 9\n3\n', '3'], ['4\n2 4 6 8\n8\n', '-1'], ['3\n1 2 3\n0\n', '0']]),
  catalogQuestion('Array Contains Target', 'Searching', 'Read n integers and a target. Print true if the target appears in the array, otherwise false.', 'Return true as soon as a matching value is found; if the loop ends, it is absent.', [['5\n4 8 2 9 1\n9\n', 'true'], ['4\n1 3 5 7\n4\n', 'false'], ['1\n6\n6\n', 'true']]),
  catalogQuestion('Compare Two Arrays', 'Arrays', 'Read n, then n integers, then m, then m integers. Print true only if both arrays have the same length and values in the same order.', 'Check lengths first, then compare corresponding positions.', [['3\n1 2 3\n3\n1 2 3\n', 'true'], ['3\n1 2 3\n3\n3 2 1\n', 'false'], ['2\n4 5\n3\n4 5 6\n', 'false']]),
  catalogQuestion('Matrix Row Sums', 'Arrays', 'Read row count, column count, then a rectangular integer matrix. Print each row sum on one line.', 'For each row, reset a sum to zero and add every column value.', [['2 3\n1 2 3\n4 5 6\n', '6 15'], ['3 1\n-2\n0\n7\n', '-2 0 7'], ['1 2\n5 -5\n', '0']]),
  catalogQuestion('Matrix Main Diagonal Sum', 'Arrays', 'Read n and an n by n matrix. Print the sum of the main diagonal from top-left to bottom-right.', 'Add matrix[i][i] for i from zero through n - 1.', [['3\n1 2 3\n4 5 6\n7 8 9\n', '15'], ['2\n-1 4\n8 3\n', '2'], ['1\n42\n', '42']]),
  catalogQuestion('Transpose a Matrix', 'Arrays', 'Read row count, column count, then a rectangular matrix. Print its transpose in row-major order.', 'In the output, each original column becomes a row.', [['2 3\n1 2 3\n4 5 6\n', '1 4 2 5 3 6'], ['3 1\n7\n8\n9\n', '7 8 9'], ['1 2\n-1 5\n', '-1 5']]),
  catalogQuestion('Count Prime Numbers in Array', 'Arrays', 'Read n integers and print how many are prime. Values below 2 are not prime.', 'For each value at least 2, test divisors only up to its square root.', [['6\n2 3 4 5 1 9\n', '3'], ['4\n-2 0 1 2\n', '1'], ['3\n11 13 17\n', '3']]),
]

const questionBatchNext50 = [
  catalogQuestion('Move Negatives to Front', 'Arrays', 'Read n integers and print all negative values first, then non-negative values, preserving the original order within both groups.', 'Collect the negative values in a pass, then append the non-negative values in another pass.', [['5\n3 -1 0 -4 2\n', '-1 -4 3 0 2'], ['4\n-5 -2 7 1\n', '-5 -2 7 1'], ['3\n0 4 8\n', '0 4 8']]),
  catalogQuestion('Product of Array Values', 'Arrays', 'Read n integers and print their product. Test values are small enough to fit in a long.', 'Start the product at 1 and multiply each input value once.', [['4\n1 2 3 4\n', '24'], ['3\n-1 2 -3\n', '6'], ['4\n2 0 5 7\n', '0']]),
  catalogQuestion('Count Values Greater Than K', 'Arrays', 'Read n integers and a value k. Print how many array values are strictly greater than k.', 'Use a strict greater-than comparison; values equal to k do not count.', [['5\n1 5 7 2 4\n4\n', '2'], ['3\n1 2 3\n3\n', '0'], ['4\n8 9 10 11\n7\n', '4']]),
  catalogQuestion('First Duplicate Value', 'Arrays', 'Read n integers and print the first value encountered whose earlier occurrence has already appeared. Print -1 if no value repeats.', 'Scan left to right and check a set of values already seen before adding the current value.', [['6\n2 1 3 5 3 2\n', '3'], ['3\n1 2 3\n', '-1'], ['3\n4 4 5\n', '4']]),
  catalogQuestion('Shift Elements Right Once', 'Arrays', 'Read an array and move its last value to the front, preserving the order of the other values.', 'Save the last value before shifting the other elements one position right.', [['5\n1 2 3 4 5\n', '5 1 2 3 4'], ['3\n-1 0 8\n', '8 -1 0'], ['1\n42\n', '42']]),
  catalogQuestion('Running Maximum Array', 'Arrays', 'Read n integers and print the largest value seen so far at each index.', 'Keep a maximum-so-far value and update it only when the current value is larger.', [['5\n2 1 5 3 6\n', '2 2 5 5 6'], ['4\n-4 -2 -7 -1\n', '-4 -2 -2 -1'], ['1\n9\n', '9']]),
  catalogQuestion('Count Local Peaks', 'Arrays', 'Read n integers and count interior values that are strictly greater than both immediate neighbors. Endpoints are not considered peaks.', 'Check indices from 1 through n - 2 and compare each value with its two neighbors.', [['5\n1 3 2 4 1\n', '2'], ['3\n1 2 3\n', '0'], ['2\n5 1\n', '0']]),
  catalogQuestion('Maximum Adjacent Difference', 'Arrays', 'Read n integers and print the largest absolute difference between neighboring values. Print 0 when n is 1.', 'For each adjacent pair, compute the absolute difference and keep the largest.', [['4\n1 5 2 10\n', '8'], ['3\n-4 -1 -8\n', '7'], ['1\n42\n', '0']]),
  catalogQuestion('Longest Increasing Contiguous Run', 'Arrays', 'Read n integers and print the length of the longest contiguous run that is strictly increasing. n is at least 1.', 'Reset the current run length when a value is not greater than its predecessor.', [['5\n1 2 2 3 4\n', '3'], ['4\n9 7 5 1\n', '1'], ['1\n6\n', '1']]),
  catalogQuestion('Count Pairs With Sum K', 'Arrays', 'Read n integers and k. Count index pairs i < j whose values sum to k. Different index pairs count separately.', 'For each index, compare only with later indices so each pair is counted once.', [['4\n1 1 2 2\n3\n', '4'], ['3\n1 2 3\n4\n', '1'], ['3\n1 1 1\n5\n', '0']]),
  catalogQuestion('Merge and Sort Two Arrays', 'Arrays', 'Read n, n integers, m, then m integers. Print all values from both arrays in ascending order.', 'Copy both arrays into one collection and sort the combined values.', [['3\n1 4 7\n2\n2 3\n', '1 2 3 4 7'], ['2\n5 -1\n3\n4 0 2\n', '-1 0 2 4 5'], ['1\n3\n1\n3\n', '3 3']]),
  catalogQuestion('Common Values in Two Arrays', 'Arrays', 'Read n, the first array, m, and the second array. Print distinct common values in ascending order.', 'Use a set for membership, remove duplicates, then sort the common values.', [['4\n4 2 2 1\n4\n3 2 2 4\n', '2 4'], ['3\n1 3 5\n2\n2 4\n', ''], ['3\n7 7 2\n3\n7 2 2\n', '2 7']]),
  catalogQuestion('Sort Binary Array', 'Sorting', 'Read n values containing only 0 or 1 and print them in ascending order.', 'Count zeroes, then print that many zeroes followed by the ones.', [['5\n1 0 1 0 1\n', '0 0 1 1 1'], ['4\n0 0 0 0\n', '0 0 0 0'], ['3\n1 1 1\n', '1 1 1']]),
  catalogQuestion('Find Missing Value from 1 to N', 'Arrays', 'Read n, followed by n - 1 distinct values from 1 through n. Print the missing value.', 'The sum from 1 through n minus the input sum is the missing value.', [['5\n1 2 4 5\n', '3'], ['1\n', '1'], ['4\n4 1 2\n', '3']]),
  catalogQuestion('Minimum Adjacent Difference', 'Arrays', 'Read n integers and print the smallest absolute difference between any two neighboring values. n is at least 2.', 'Compare each neighboring pair and keep the smallest absolute difference.', [['4\n1 5 2 10\n', '3'], ['3\n7 7 9\n', '0'], ['2\n-4 3\n', '7']]),
  catalogQuestion('Count Consonants', 'Strings', 'Read one English word and count its consonant letters, ignoring letter case.', 'Count alphabetic letters that are not a, e, i, o, or u.', [['banana\n', '3'], ['AEIOU\n', '0'], ['CodeLens\n', '5']]),
  catalogQuestion('Remove Vowels from Word', 'Strings', 'Read one word and print it with all English vowels removed, ignoring letter case.', 'Check each character against both lowercase and uppercase vowels.', [['Education\n', 'dctn'], ['AEIOU\n', ''], ['rhythm\n', 'rhythm']]),
  catalogQuestion('Keep Only Digits', 'Strings', 'Read one token and print only its digit characters, in their original order.', 'Append a character only when Character.isDigit returns true.', [['a1b23\n', '123'], ['hello\n', ''], ['20x26\n', '2026']]),
  catalogQuestion('First Repeated Character', 'Strings', 'Read one word and print the first character encountered for the second time. Print # when all characters are unique.', 'Scan from left to right with a set; the first failed add identifies the repeated character.', [['abca\n', 'a'], ['hello\n', 'l'], ['abcd\n', '#']]),
  catalogQuestion('Sort Lowercase Letters', 'Strings', 'Read a lowercase English word and print its characters in alphabetical order.', 'Convert the word to a character array and sort the characters.', [['code\n', 'cdeo'], ['banana\n', 'aaabnn'], ['a\n', 'a']]),
  catalogQuestion('Capitalize Each Word', 'Strings', 'Read a sentence of lowercase words separated by single spaces. Capitalize the first letter of every word.', 'Capitalize the first character and each character that follows a space.', [['java is fun\n', 'Java Is Fun'], ['hello\n', 'Hello'], ['a b\n', 'A B']]),
  catalogQuestion('String Rotation Check', 'Strings', 'Read two words and print true if the second is a rotation of the first, otherwise false.', 'Rotations have equal lengths; the second word must appear inside the first word repeated twice.', [['waterbottle erbottlewat\n', 'true'], ['abc cab\n', 'true'], ['abc acb\n', 'false']]),
  catalogQuestion('Count Substring Occurrences', 'Strings', 'Read a text and a non-empty pattern as two tokens. Count overlapping occurrences of the pattern in the text.', 'After a match, continue searching from the next character so overlapping matches count.', [['aaaa aa\n', '3'], ['banana ana\n', '2'], ['abc d\n', '0']]),
  catalogQuestion('Remove Character from Word', 'Strings', 'Read a word and a character. Print the word after removing every occurrence of that character.', 'Copy only characters that are different from the requested one.', [['banana a\n', 'bnn'], ['hello l\n', 'heo'], ['code z\n', 'code']]),
  catalogQuestion('Count Spaces in Sentence', 'Strings', 'Read a full line and print the number of space characters in it, including repeated and leading spaces.', 'Read the full line with nextLine and count each literal space.', [['a b  c\n', '3'], ['hello\n', '0'], ['  \n', '2']]),
  catalogQuestion('Digital Root', 'Math', 'Read a non-negative integer and repeatedly sum its digits until one digit remains. Print that digit.', 'Repeat digit-sum calculation while the value has at least two digits.', [['9875\n', '2'], ['0\n', '0'], ['38\n', '2']]),
  catalogQuestion('Perfect Square Check', 'Math', 'Read a non-negative integer and print true if it is a perfect square, otherwise false.', 'Find an integer whose square equals n, or compare a square-root candidate carefully.', [['16\n', 'true'], ['17\n', 'false'], ['0\n', 'true']]),
  catalogQuestion('Harshad Number Check', 'Math', 'Read a positive integer and print true if it is divisible by the sum of its digits.', 'Find the digit sum first, then check whether n % digitSum equals zero.', [['18\n', 'true'], ['19\n', 'false'], ['1\n', 'true']]),
  catalogQuestion('Strong Number Check', 'Math', 'Read a non-negative integer and print true if the sum of the factorials of its digits equals the number.', 'Calculate each digit factorial and add them; define 0! as 1.', [['145\n', 'true'], ['123\n', 'false'], ['2\n', 'true']]),
  catalogQuestion('Power of Three Check', 'Math', 'Read an integer and print true if it is a positive power of 3, otherwise false.', 'Repeatedly divide by 3 while divisible; the final value must be 1 and the input must be positive.', [['1\n', 'true'], ['27\n', 'true'], ['45\n', 'false']]),
  catalogQuestion('Sum of Squares from 1 to N', 'Math', 'Read a non-negative integer n and print 1² + 2² + ... + n². For zero, print zero.', 'Add i * i for each i from 1 through n, or use n(n+1)(2n+1)/6.', [['3\n', '14'], ['0\n', '0'], ['5\n', '55']]),
  catalogQuestion('Arithmetic Progression Term', 'Math', 'Read the first term a, common difference d, and positive term number n. Print the nth term.', 'The nth term is a + (n - 1) * d.', [['2 3 5\n', '14'], ['10 -2 4\n', '4'], ['-1 0 1\n', '-1']]),
  catalogQuestion('Trailing Zeroes in Factorial', 'Math', 'Read n and print the number of zeroes at the end of n factorial. n is from 0 to 1,000,000,000.', 'Count factors of 5 by adding n / 5, n / 25, n / 125, and so on.', [['5\n', '1'], ['10\n', '2'], ['0\n', '0']]),
  catalogQuestion('Binary to Decimal', 'Math', 'Read a valid binary string of at most 31 bits and print its decimal value.', 'Move left through the bits, multiplying the accumulated value by 2 and adding the next bit.', [['10110\n', '22'], ['0\n', '0'], ['111111\n', '63']]),
  catalogQuestion('Seconds to Clock', 'Math', 'Read seconds from 0 through 86399 and print the time as HH:MM:SS using two digits per part.', 'Use division and remainder by 3600 and 60; format every part with leading zeroes.', [['3661\n', '01:01:01'], ['0\n', '00:00:00'], ['86399\n', '23:59:59']]),
  catalogQuestion('Days in Month', 'Math', 'Read a month number and year, then print the number of days in that month.', 'February has 29 days in leap years; April, June, September, and November have 30.', [['2 2024\n', '29'], ['2 1900\n', '28'], ['4 2025\n', '30']]),
  catalogQuestion('Number of Divisors', 'Math', 'Read a positive integer and print the number of its positive divisors.', 'Count positive d for which n % d equals zero.', [['12\n', '6'], ['1\n', '1'], ['13\n', '2']]),
  catalogQuestion('Coprime Check', 'Math', 'Read two positive integers and print true if their greatest common divisor is 1.', 'Use the Euclidean algorithm to find the gcd, then compare it with 1.', [['14 25\n', 'true'], ['12 18\n', 'false'], ['1 1\n', 'true']]),
  catalogQuestion('Sum of First N Even Numbers', 'Math', 'Read a non-negative integer n and print the sum of the first n positive even numbers.', 'The first n positive even numbers sum to n * (n + 1).', [['3\n', '12'], ['0\n', '0'], ['5\n', '30']]),
  catalogQuestion('Sum of First N Odd Numbers', 'Math', 'Read a non-negative integer n and print the sum of the first n positive odd numbers.', 'The first n positive odd numbers sum to n squared.', [['3\n', '9'], ['0\n', '0'], ['5\n', '25']]),
  catalogQuestion('Lower Bound Index', 'Searching', 'Read a sorted array and target. Print the first index whose value is greater than or equal to target, or n if none qualifies.', 'Use binary search to find the first position where the array value is not less than target.', [['5\n1 3 3 7 9\n4\n', '3'], ['4\n2 4 6 8\n0\n', '0'], ['5\n1 3 3 7 9\n10\n', '5']]),
  catalogQuestion('Upper Bound Index', 'Searching', 'Read a sorted array and target. Print the first index whose value is strictly greater than target, or n if none qualifies.', 'Use binary search to find the first position where the array value is greater than target.', [['5\n1 3 3 7 9\n3\n', '3'], ['4\n2 4 6 8\n9\n', '4'], ['3\n1 2 3\n0\n', '0']]),
  catalogQuestion('Count Occurrences in Sorted Array', 'Searching', 'Read a sorted array and target. Print how many times the target occurs.', 'Find the first and last matching positions, or count matches while scanning.', [['6\n1 2 2 2 3 4\n2\n', '3'], ['4\n1 3 5 7\n4\n', '0'], ['3\n8 8 8\n8\n', '3']]),
  catalogQuestion('Matrix Column Sums', 'Arrays', 'Read row count, column count, and a rectangular matrix. Print the sum of each column from left to right.', 'For each column, add that column’s value from every row.', [['2 3\n1 2 3\n4 5 6\n', '5 7 9'], ['3 1\n-2\n0\n7\n', '5'], ['1 2\n5 -5\n', '5 -5']]),
  catalogQuestion('Matrix Boundary Sum', 'Arrays', 'Read rows, columns, and a matrix. Print the sum of its boundary cells, counting each cell once.', 'A cell is on the boundary if it is in the first/last row or first/last column.', [['3 3\n1 2 3\n4 5 6\n7 8 9\n', '40'], ['2 3\n1 2 3\n4 5 6\n', '21'], ['1 1\n7\n', '7']]),
  catalogQuestion('Secondary Diagonal Sum', 'Arrays', 'Read n and an n by n matrix. Print the sum from the top-right to bottom-left diagonal.', 'Add matrix[i][n - 1 - i] for each row.', [['3\n1 2 3\n4 5 6\n7 8 9\n', '15'], ['2\n1 2\n3 4\n', '5'], ['1\n7\n', '7']]),
  catalogQuestion('Flatten Matrix Row Major', 'Arrays', 'Read rows, columns, and a matrix. Print all values row by row in their original order.', 'Visit rows outside and columns inside to preserve row-major order.', [['2 3\n1 2 3\n4 5 6\n', '1 2 3 4 5 6'], ['3 1\n7\n8\n9\n', '7 8 9'], ['1 2\n-1 5\n', '-1 5']]),
  catalogQuestion('Identity Matrix Check', 'Arrays', 'Read n and an n by n matrix. Print true if diagonal cells are 1 and every other cell is 0.', 'Compare matrix[i][j] with 1 when i equals j, and with 0 otherwise.', [['2\n1 0\n0 1\n', 'true'], ['2\n1 1\n0 1\n', 'false'], ['1\n1\n', 'true']]),
  catalogQuestion('Count Zero Cells in Matrix', 'Arrays', 'Read rows, columns, and a matrix. Print how many cells contain zero.', 'Visit every cell once and increase a counter when its value equals zero.', [['2 3\n0 1 0\n2 0 3\n', '3'], ['1 2\n4 5\n', '0'], ['2 2\n0 0\n0 0\n', '4']]),
  catalogQuestion('Row With Largest Matrix Sum', 'Arrays', 'Read rows, columns, and a matrix. Print the zero-based index of the row with the largest sum. If tied, print the first row.', 'Compute each row sum and update the selected index only for a strictly larger sum.', [['3 2\n1 2\n5 0\n2 3\n', '1'], ['2 2\n4 4\n3 5\n', '0'], ['1 3\n-1 0 2\n', '0']]),
]

const questionBatchFinal100 = [
  catalogQuestion('Count Values Below Threshold', 'Arrays', 'Read n integers and k. Print the count of values strictly less than k.', 'Compare each value with k using a strict less-than test.', [['5\n1 5 7 2 4\n4\n', '2'], ['3\n1 2 3\n1\n', '0'], ['4\n-3 -2 0 8\n0\n', '2']]),
  catalogQuestion('Sum Values at Even Indices', 'Arrays', 'Read n integers and print the sum at zero-based even indices.', 'Visit indices 0, 2, 4, and so on while the index is less than n.', [['5\n1 2 3 4 5\n', '9'], ['4\n-2 7 0 3\n', '-2'], ['1\n8\n', '8']]),
  catalogQuestion('Sum Values at Odd Indices', 'Arrays', 'Read n integers and print the sum at zero-based odd indices.', 'Start at index 1 and advance by 2 while the index is less than n.', [['5\n1 2 3 4 5\n', '6'], ['4\n-2 7 0 3\n', '10'], ['1\n8\n', '0']]),
  catalogQuestion('Count Equal Neighbor Pairs', 'Arrays', 'Read n integers and count adjacent pairs whose values are equal.', 'Compare each element with its next neighbor; there are n - 1 pairs.', [['6\n1 1 2 2 2 3\n', '3'], ['4\n1 2 3 4\n', '0'], ['1\n7\n', '0']]),
  catalogQuestion('Find First Local Minimum', 'Arrays', 'Read n integers and print the first interior index smaller than both neighbors, or -1.', 'Check only indices from 1 through n - 2, stopping at the first strict local minimum.', [['5\n5 3 4 2 6\n', '1'], ['4\n1 2 3 4\n', '-1'], ['3\n3 1 3\n', '1']]),
  catalogQuestion('Count Sign Changes', 'Arrays', 'Read n nonzero integers and count adjacent pairs with different signs.', 'Two neighboring values change sign when one is negative and the other positive.', [['5\n-1 2 3 -4 5\n', '3'], ['4\n1 2 3 4\n', '0'], ['3\n-2 -1 4\n', '1']]),
  catalogQuestion('Array Average', 'Arrays', 'Read n integers (n at least 1) and print their arithmetic mean. Decimal output is accepted.', 'Use floating-point division of the total by n.', [['4\n1 2 3 4\n', '2.5'], ['3\n-2 0 2\n', '0.0'], ['1\n7\n', '7.0']]),
  catalogQuestion('Count Values in Inclusive Range', 'Arrays', 'Read n integers and bounds low and high. Count values from low through high, including both bounds.', 'A value qualifies when it is at least low and at most high.', [['6\n1 3 5 7 9 5\n3 7\n', '4'], ['3\n1 2 3\n4 8\n', '0'], ['4\n-2 0 2 4\n-2 2\n', '3']]),
  catalogQuestion('Interleave Two Equal Arrays', 'Arrays', 'Read n and two arrays of length n. Print their values alternating, starting with the first array.', 'For each index, append one value from each array in order.', [['3\n1 2 3\n4 5 6\n', '1 4 2 5 3 6'], ['1\n7\n8\n', '7 8'], ['2\n-1 -2\n3 4\n', '-1 3 -2 4']]),
  catalogQuestion('Separate Even and Odd Values', 'Arrays', 'Read n integers and print all even values followed by all odd values, preserving order in each group.', 'Make one pass for even values and a second pass for odd values.', [['5\n1 2 3 4 6\n', '2 4 6 1 3'], ['4\n-2 7 0 3\n', '-2 0 7 3'], ['3\n1 3 5\n', '1 3 5']]),
  catalogQuestion('Find Third Largest Distinct Value', 'Arrays', 'Read at least three distinct integers and print the third-largest distinct value.', 'Track three distinct descending values, ignoring repeated copies.', [['6\n4 1 7 7 3 5\n', '4'], ['5\n-8 -2 -10 -4 -6\n', '-6'], ['3\n1 2 3\n', '1']]),
  catalogQuestion('Find Third Smallest Distinct Value', 'Arrays', 'Read at least three distinct integers and print the third-smallest distinct value.', 'Track three distinct ascending values, ignoring repeated copies.', [['6\n4 1 7 1 3 5\n', '4'], ['5\n-8 -2 -10 -4 -6\n', '-6'], ['3\n1 2 3\n', '3']]),
  catalogQuestion('Reverse Array In Place Output', 'Arrays', 'Read n integers and print them in reverse order.', 'Start from index n - 1 and move down to index zero.', [['4\n1 2 3 4\n', '4 3 2 1'], ['3\n-1 0 8\n', '8 0 -1'], ['1\n9\n', '9']]),
  catalogQuestion('Right Rotate Array by K', 'Arrays', 'Read n, n integers, then k. Print the array rotated right by k positions; k may exceed n.', 'Reduce k modulo n, then map each output position to its wrapped input index.', [['5\n1 2 3 4 5\n2\n', '4 5 1 2 3'], ['4\n1 2 3 4\n6\n', '3 4 1 2'], ['1\n7\n9\n', '7']]),
  catalogQuestion('Left Rotate Array by K', 'Arrays', 'Read n, n integers, then k. Print the array rotated left by k positions; k may exceed n.', 'Reduce k modulo n and read from index (i + k) modulo n.', [['5\n1 2 3 4 5\n2\n', '3 4 5 1 2'], ['4\n1 2 3 4\n6\n', '3 4 1 2'], ['1\n7\n9\n', '7']]),
  catalogQuestion('Count Strictly Increasing Pairs', 'Arrays', 'Read n integers and count adjacent pairs where the right value is greater than the left value.', 'Compare arr[i + 1] with arr[i] for i from zero to n - 2.', [['5\n1 3 2 4 4\n', '2'], ['3\n3 2 1\n', '0'], ['1\n8\n', '0']]),
  catalogQuestion('Find Longest Equal Run', 'Arrays', 'Read n integers and print the length of the longest contiguous run of equal values.', 'Track the current run and reset it when the value changes.', [['7\n1 1 2 2 2 3 3\n', '3'], ['4\n1 2 3 4\n', '1'], ['5\n9 9 9 9 9\n', '5']]),
  catalogQuestion('Count Values Equal to Their Index', 'Arrays', 'Read n integers and count positions i where arr[i] equals i.', 'Use zero-based indices and compare each value to its current index.', [['5\n0 2 2 3 8\n', '3'], ['3\n1 1 1\n', '0'], ['1\n0\n', '1']]),
  catalogQuestion('Find Closest Value to Target', 'Arrays', 'Read n integers and target. Print the value with smallest absolute distance; ties choose the smaller value.', 'Compare absolute differences and use the smaller value to break ties.', [['5\n1 5 9 12 15\n10\n', '9'], ['4\n-5 -1 3 8\n1\n', '-1'], ['3\n2 4 6\n5\n', '4']]),
  catalogQuestion('Count Values with Even Frequency', 'Arrays', 'Read n integers and count distinct values that appear an even number of times.', 'Build frequencies, then count entries whose frequency modulo 2 is zero.', [['7\n1 1 2 2 2 3 3\n', '2'], ['4\n1 2 3 4\n', '4'], ['5\n7 7 7 7 7\n', '0']]),
  catalogQuestion('Count Lowercase Letters', 'Strings', 'Read one token and count lowercase English letters.', 'Count characters between a and z, inclusive.', [['CodeLensAI\n', '6'], ['JAVA\n', '0'], ['a1-b\n', '2']]),
  catalogQuestion('Count Non-Alphanumeric Characters', 'Strings', 'Read one token and count characters that are neither letters nor digits.', 'Use Character.isLetterOrDigit and count characters for which it is false.', [['a-b_2\n', '2'], ['hello\n', '0'], ['!@#\n', '3']]),
  catalogQuestion('Remove Punctuation from Text', 'Strings', 'Read one token and print it with punctuation characters removed. Keep letters and digits.', 'Append only characters that are letters or digits.', [['hi,!there?\n', 'hithere'], ['a-b.c\n', 'abc'], ['Java2026\n', 'Java2026']]),
  catalogQuestion('Count a Specific Letter Ignoring Case', 'Strings', 'Read a word and a letter. Count matches without considering uppercase or lowercase.', 'Convert both characters to the same case before comparing.', [['Banana a\n', '3'], ['Hello L\n', '2'], ['code z\n', '0']]),
  catalogQuestion('Find First Uppercase Position', 'Strings', 'Read one token and print the zero-based index of its first uppercase letter, or -1.', 'Scan from index zero and stop at the first uppercase character.', [['javaCode\n', '4'], ['HELLO\n', '0'], ['lowercase\n', '-1']]),
  catalogQuestion('Find Last Vowel Position', 'Strings', 'Read one word and print the zero-based index of its last English vowel, ignoring case, or -1.', 'Scan all characters and update the saved index whenever a vowel is found.', [['education\n', '7'], ['rhythm\n', '-1'], ['area\n', '3']]),
  catalogQuestion('Reverse Each Word', 'Strings', 'Read a sentence of words separated by single spaces and reverse every word without changing word order.', 'Reverse characters within each split word, then join the words with spaces.', [['code lens ai\n', 'edoc snel ia'], ['hello\n', 'olleh'], ['a bc\n', 'a cb']]),
  catalogQuestion('Remove All Spaces', 'Strings', 'Read a full line and print it with all literal spaces removed.', 'Read the whole line, then skip every space character.', [['a b  c\n', 'abc'], ['hello\n', 'hello'], ['  x y \n', 'xy']]),
  catalogQuestion('Normalize Multiple Spaces', 'Strings', 'Read a full line and replace every run of spaces with one space; remove leading and trailing spaces.', 'Trim the line and split on one-or-more spaces before joining with one space.', [['  java   is fun  \n', 'java is fun'], ['one\n', 'one'], ['a  b\n', 'a b']]),
  catalogQuestion('Check String Starts with Prefix', 'Strings', 'Read a word and a prefix, then print true if the word starts with the prefix.', 'Use startsWith after reading both tokens.', [['program programming\n', 'true'], ['java python\n', 'false'], ['cat cat\n', 'true']]),
  catalogQuestion('Check String Ends with Suffix', 'Strings', 'Read a word and suffix, then print true if the word ends with the suffix.', 'Use endsWith to compare the final characters.', [['program gram\n', 'true'], ['java vaa\n', 'false'], ['hello o\n', 'true']]),
  catalogQuestion('Extract Middle Character', 'Strings', 'Read a non-empty word. Print its middle character; for even length, print the two middle characters.', 'The middle index is length / 2; even lengths use indices length / 2 - 1 and length / 2.', [['abcde\n', 'c'], ['java\n', 'av'], ['x\n', 'x']]),
  catalogQuestion('Count Adjacent Vowel Pairs', 'Strings', 'Read one lowercase word and count adjacent pairs where both characters are vowels.', 'Check every neighboring pair from index zero through length minus two.', [['beautiful\n', '2'], ['rhythm\n', '0'], ['aeiou\n', '4']]),
  catalogQuestion('Remove First Character', 'Strings', 'Read one non-empty word and print it without its first character.', 'Take the substring starting at index one.', [['hello\n', 'ello'], ['a\n', ''], ['CodeLens\n', 'odeLens']]),
  catalogQuestion('Remove Last Character', 'Strings', 'Read one non-empty word and print it without its last character.', 'Take the substring from zero up to, but not including, length minus one.', [['hello\n', 'hell'], ['a\n', ''], ['CodeLens\n', 'CodeLen']]),
  catalogQuestion('Count Words Starting with Vowel', 'Strings', 'Read n lowercase words and count those that start with an English vowel.', 'Inspect the first character of each non-empty word.', [['4\napple pear orange kiwi\n', '2'], ['3\numbrella egg ink\n', '3'], ['2\ncat dog\n', '0']]),
  catalogQuestion('Sort Words by Length', 'Strings', 'Read n words and print them in ascending length order; ties preserve input order.', 'Use a stable sort comparing word lengths only.', [['4\npear a banana fig\n', 'a fig pear banana'], ['3\none two six\n', 'one two six'], ['1\nhello\n', 'hello']]),
  catalogQuestion('Convert Word to Initials', 'Strings', 'Read a full name of words and print the first letter of each word in uppercase, separated by periods.', 'Split the trimmed name into words and take each first character.', [['ada lovelace\n', 'A.L'], ['grace brewster hopper\n', 'G.B.H'], ['single\n', 'S']]),
  catalogQuestion('Count Character Groups', 'Strings', 'Read a word and count how many groups of identical adjacent characters it contains.', 'The first character starts a group; each character different from its predecessor starts another.', [['aaabbc\n', '3'], ['abcd\n', '4'], ['zzzz\n', '1']]),
  catalogQuestion('Check Alternating Character Case', 'Strings', 'Read a word of English letters and print true if adjacent letters alternate uppercase and lowercase.', 'Compare the uppercase status of each character with the previous one.', [['aBcD\n', 'true'], ['AbCd\n', 'true'], ['aBCd\n', 'false']]),
  catalogQuestion('Sum of Odd Digits', 'Math', 'Read a non-negative integer and print the sum of its odd decimal digits.', 'Extract each digit with remainder 10 and add it only when it is odd.', [['5382\n', '8'], ['2468\n', '0'], ['0\n', '0']]),
  catalogQuestion('Product of Digits', 'Math', 'Read a positive integer and print the product of its decimal digits.', 'Start the product at 1 and multiply each extracted digit.', [['234\n', '24'], ['105\n', '0'], ['7\n', '7']]),
  catalogQuestion('Count Zero Digits', 'Math', 'Read a non-negative integer and count zero digits; the number 0 contains one zero digit.', 'Handle input zero separately, then inspect each digit using remainder 10.', [['102030\n', '3'], ['7\n', '0'], ['0\n', '1']]),
  catalogQuestion('Check Numeric Palindrome by String', 'Math', 'Read a non-negative integer and print true if its decimal digits are the same forward and backward.', 'Convert to text and compare matching characters from both ends.', [['1221\n', 'true'], ['120\n', 'false'], ['0\n', 'true']]),
  catalogQuestion('Print Number Sign', 'Math', 'Read an integer and print positive, negative, or zero.', 'Check greater than zero, less than zero, then the remaining zero case.', [['8\n', 'positive'], ['-3\n', 'negative'], ['0\n', 'zero']]),
  catalogQuestion('Sum of Multiples of K', 'Math', 'Read positive n and k. Print the sum of positive multiples of k that are at most n.', 'Add k, 2k, and continue while the multiple does not exceed n.', [['20 6\n', '36'], ['5 8\n', '0'], ['10 5\n', '15']]),
  catalogQuestion('Count Multiples in Range', 'Math', 'Read integers low, high, and positive k. Count multiples of k in the inclusive range.', 'Visit each integer from low through high and test divisibility by k.', [['1 12 3\n', '4'], ['5 9 4\n', '1'], ['-4 4 2\n', '5']]),
  catalogQuestion('Sum of Arithmetic Sequence', 'Math', 'Read first term a, difference d, and term count n. Print the sum of the n terms.', 'Generate each term starting at a and add d after every term.', [['2 3 4\n', '26'], ['5 0 3\n', '15'], ['-1 2 3\n', '3']]),
  catalogQuestion('Convert Minutes to Hours', 'Math', 'Read a non-negative number of minutes and print full hours and remaining minutes as H M.', 'Hours are minutes divided by 60; remainder gives leftover minutes.', [['135\n', '2 15'], ['59\n', '0 59'], ['60\n', '1 0']]),
  catalogQuestion('Convert Days to Weeks', 'Math', 'Read a non-negative number of days and print full weeks and remaining days as W D.', 'Divide by 7 for full weeks and use the remainder for days.', [['17\n', '2 3'], ['6\n', '0 6'], ['7\n', '1 0']]),
  catalogQuestion('Calculate Discounted Price', 'Math', 'Read price and discount percentage as decimals. Print the final price after the discount.', 'Subtract price multiplied by percentage divided by 100 from the original price.', [['100 20\n', '80.0'], ['50 0\n', '50.0'], ['80 25\n', '60.0']]),
  catalogQuestion('Find Rectangle Perimeter', 'Math', 'Read width and height and print the rectangle perimeter.', 'The perimeter is twice the sum of width and height.', [['4 7\n', '22'], ['1 1\n', '4'], ['10 3\n', '26']]),
  catalogQuestion('Find Triangle Validity', 'Math', 'Read three positive side lengths and print true if they can form a triangle.', 'Each pair of sides must sum to more than the remaining side.', [['3 4 5\n', 'true'], ['1 2 3\n', 'false'], ['5 5 8\n', 'true']]),
  catalogQuestion('Classify Triangle by Sides', 'Math', 'Read three valid positive triangle sides and print equilateral, isosceles, or scalene.', 'All equal means equilateral, any equal pair means isosceles, otherwise scalene.', [['3 3 3\n', 'equilateral'], ['3 3 5\n', 'isosceles'], ['3 4 5\n', 'scalene']]),
  catalogQuestion('Find Greatest of Four Values', 'Math', 'Read four integers and print the largest.', 'Initialize from the first value and compare each remaining value.', [['1 9 4 2\n', '9'], ['-4 -2 -9 -1\n', '-1'], ['5 5 2 3\n', '5']]),
  catalogQuestion('Calculate Absolute Difference', 'Math', 'Read two integers and print the non-negative difference between them.', 'Subtract the smaller value from the larger, or apply an absolute-value function.', [['3 9\n', '6'], ['-4 2\n', '6'], ['5 5\n', '0']]),
  catalogQuestion('Find Remainder without Modulo', 'Math', 'Read non-negative a and positive b. Print the remainder after dividing a by b.', 'The remainder equals a minus (a divided by b) multiplied by b.', [['17 5\n', '2'], ['20 4\n', '0'], ['3 7\n', '3']]),
  catalogQuestion('Count Factors of Two', 'Math', 'Read a positive integer and count how many times it can be divided evenly by 2.', 'Repeatedly divide by 2 while the current value is even.', [['40\n', '3'], ['7\n', '0'], ['16\n', '4']]),
  catalogQuestion('Check Divisibility by Both Values', 'Math', 'Read n, a, and b. Print true if n is divisible by both a and b.', 'Both remainders n % a and n % b must equal zero.', [['24 3 4\n', 'true'], ['18 3 4\n', 'false'], ['0 5 7\n', 'true']]),
  catalogQuestion('Find Sum Until Zero', 'Math', 'Read integers until zero appears and print the sum before that zero. The terminating zero is not included.', 'Keep reading and adding while the current value is nonzero.', [['3 4 -2 0 8\n', '5'], ['0 5\n', '0'], ['10 -3 2 0\n', '9']]),
  catalogQuestion('Count Positive Inputs Until Zero', 'Math', 'Read integers until zero appears and count positive values before it.', 'Stop at zero; increase the count only for values greater than zero.', [['3 -1 5 0 8\n', '2'], ['0 4\n', '0'], ['-2 -3 1 2 0\n', '2']]),
  catalogQuestion('Find Maximum Until Zero', 'Math', 'Read at least one integer followed by zero. Print the largest value before the zero.', 'Initialize from the first value and update the maximum until the sentinel zero.', [['-3 -1 -8 0\n', '-1'], ['4 9 2 0\n', '9'], ['7 0\n', '7']]),
  catalogQuestion('Count Divisors in an Interval', 'Math', 'Read n, low, and high. Count divisors of n that lie in the inclusive interval.', 'Check each d from low through high for n % d equal to zero.', [['12 2 8\n', '4'], ['7 1 3\n', '1'], ['16 4 6\n', '2']]),
  catalogQuestion('Check Abundant Number', 'Math', 'Read a positive integer and print true if the sum of its proper positive divisors is greater than the number.', 'Add divisors below n and compare their sum with n.', [['12\n', 'true'], ['28\n', 'false'], ['1\n', 'false']]),
  catalogQuestion('Check Automorphic Number', 'Math', 'Read a non-negative integer and print true if its square ends with the number itself.', 'Compare the final number-of-digits digits of n squared with n.', [['25\n', 'true'], ['7\n', 'false'], ['1\n', 'true']]),
  catalogQuestion('Count Set Bits', 'Math', 'Read a non-negative integer and count the 1 bits in its binary representation.', 'Repeatedly inspect n % 2 and divide n by 2.', [['13\n', '3'], ['0\n', '0'], ['15\n', '4']]),
  catalogQuestion('Find Binary Digit Count', 'Math', 'Read a positive integer and print how many binary digits are in its representation.', 'Repeatedly divide by 2, counting steps until the value becomes zero.', [['8\n', '4'], ['1\n', '1'], ['15\n', '4']]),
  catalogQuestion('Add One to Binary String', 'Math', 'Read a binary string and print its binary value plus one, without leading zeroes.', 'Perform binary carry from the rightmost digit, or parse and convert within the input limit.', [['1011\n', '1100'], ['0\n', '1'], ['111\n', '1000']]),
  catalogQuestion('Sort Values by Absolute Size', 'Sorting', 'Read n integers and print them in ascending absolute value; ties use the smaller numeric value first.', 'Sort by absolute value, then by the original signed value for ties.', [['5\n-5 2 -1 4 1\n', '-1 1 2 4 -5'], ['4\n3 -3 2 -2\n', '-2 2 -3 3'], ['1\n-7\n', '-7']]),
  catalogQuestion('Sort by Last Digit', 'Sorting', 'Read non-negative integers and sort ascending by their last decimal digit; ties preserve input order.', 'Use a stable sort with value % 10 as the key.', [['5\n23 14 31 42 25\n', '31 42 23 14 25'], ['3\n8 2 5\n', '2 5 8'], ['1\n40\n', '40']]),
  catalogQuestion('Insertion Sort Pass Count', 'Sorting', 'Read an array and print how many shifts insertion sort performs while sorting ascending.', 'A shift happens whenever a prior value moves one position to the right.', [['4\n4 3 2 1\n', '6'], ['4\n1 2 3 4\n', '0'], ['3\n2 1 2\n', '1']]),
  catalogQuestion('Count Swaps in Selection Sort', 'Sorting', 'Read n distinct integers and count actual swaps made by standard selection sort that skips self-swaps.', 'Each pass swaps only if the minimum index differs from the current index.', [['4\n4 3 2 1\n', '2'], ['4\n1 2 3 4\n', '0'], ['3\n2 3 1\n', '1']]),
  catalogQuestion('Merge Two Ordered Sequences', 'Sorting', 'Read lengths n and m followed by two sorted arrays. Print one merged sorted sequence.', 'Use two indices and repeatedly take the smaller current value.', [['3 3\n1 4 7\n2 3 8\n', '1 2 3 4 7 8'], ['2 2\n-2 5\n0 9\n', '-2 0 5 9'], ['1 3\n4\n1 2 3\n', '1 2 3 4']]),
  catalogQuestion('Check Strictly Increasing Array', 'Arrays', 'Read n integers and print true only when every value is greater than its predecessor.', 'Any adjacent pair with left value greater than or equal to right makes the answer false.', [['4\n1 2 3 4\n', 'true'], ['3\n1 1 2\n', 'false'], ['1\n7\n', 'true']]),
  catalogQuestion('Find Pivot Index', 'Arrays', 'Read n integers and print the first index whose left-side sum equals its right-side sum, or -1.', 'Maintain a left sum and compare it with total sum minus left sum and current value.', [['6\n1 7 3 6 5 6\n', '3'], ['3\n1 2 3\n', '-1'], ['1\n0\n', '0']]),
  catalogQuestion('Count Subarrays of Length K', 'Arrays', 'Read n integers and k, then count contiguous subarrays whose length is exactly k.', 'There are n - k + 1 possible starting indices when k is at most n.', [['5\n1 2 3 4 5\n3\n', '3'], ['4\n1 2 3 4\n1\n', '4'], ['3\n1 2 3\n4\n', '0']]),
  catalogQuestion('Maximum Sum of Length K Window', 'Arrays', 'Read n integers and k (1 <= k <= n). Print the largest sum among contiguous windows of length k.', 'Compute the first window, then subtract its outgoing value and add its incoming value.', [['5\n1 2 3 4 5\n2\n', '9'], ['5\n-2 3 -1 4 -5\n2\n', '3'], ['3\n7 2 1\n1\n', '7']]),
  catalogQuestion('Count Subarrays with Sum K', 'Arrays', 'Read n integers and k. Count contiguous subarrays with sum exactly k.', 'Track prefix sums and how often each needed prefix sum has appeared.', [['5\n1 1 1 1 1\n2\n', '4'], ['3\n1 -1 1\n1\n', '3'], ['3\n2 3 4\n10\n', '0']]),
  catalogQuestion('Find First Missing Nonnegative Value', 'Arrays', 'Read n distinct non-negative integers and print the smallest non-negative integer not present.', 'Mark present values or use a set, then scan upward starting from zero.', [['4\n0 1 3 4\n', '2'], ['3\n1 2 3\n', '0'], ['3\n0 1 2\n', '3']]),
  catalogQuestion('Find Majority Value if Present', 'Arrays', 'Read n integers and print the value occurring more than n / 2 times, or -1 if none exists.', 'Use a frequency map or Boyer-Moore candidate followed by a verification count.', [['5\n2 2 1 2 3\n', '2'], ['4\n1 2 3 4\n', '-1'], ['1\n7\n', '7']]),
  catalogQuestion('Count Unique Values in Sorted Input', 'Arrays', 'Read a sorted array and print the number of distinct values.', 'Count the first value, then each value different from its predecessor.', [['6\n1 1 2 2 2 5\n', '3'], ['4\n7 7 7 7\n', '1'], ['1\n9\n', '1']]),
  catalogQuestion('Find Range of Target in Sorted Array', 'Searching', 'Read sorted n values and target. Print first and last matching indices, or -1 -1 when absent.', 'Find the leftmost and rightmost occurrence with binary search.', [['6\n1 2 2 2 3 4\n2\n', '1 3'], ['4\n1 3 5 7\n4\n', '-1 -1'], ['3\n8 8 8\n8\n', '0 2']]),
  catalogQuestion('Binary Search Insertion Position', 'Searching', 'Read a sorted array and target. Print the index where target exists or should be inserted to keep order.', 'Find the first index whose value is not less than target.', [['4\n1 3 5 6\n5\n', '2'], ['4\n1 3 5 6\n2\n', '1'], ['3\n2 4 6\n8\n', '3']]),
  catalogQuestion('Find Floor Value in Sorted Array', 'Searching', 'Read sorted n values and target. Print the greatest value at most target, or -1 if none exists.', 'Find the last array value less than or equal to target.', [['5\n1 3 5 7 9\n6\n', '5'], ['3\n4 6 8\n2\n', '-1'], ['4\n2 2 2 5\n2\n', '2']]),
  catalogQuestion('Find Ceiling Value in Sorted Array', 'Searching', 'Read sorted n values and target. Print the smallest value at least target, or -1 if none exists.', 'Find the first array value greater than or equal to target.', [['5\n1 3 5 7 9\n6\n', '7'], ['3\n4 6 8\n9\n', '-1'], ['4\n2 2 2 5\n2\n', '2']]),
  catalogQuestion('Count Values in Sorted Range', 'Searching', 'Read a sorted array and low, high. Count values within the inclusive range.', 'Use lower-bound positions for low and high + 1; the difference is the count.', [['6\n1 2 2 3 5 8\n2 5\n', '4'], ['4\n1 3 5 7\n8 9\n', '0'], ['5\n2 2 2 2 2\n2 2\n', '5']]),
  catalogQuestion('Find Peak Index in Array', 'Searching', 'Read an array with at least one peak and print an index whose value is greater than its neighbors; endpoints compare with their one neighbor.', 'Use binary search on the slope or scan and verify endpoint rules.', [['4\n1 3 2 1\n', '1'], ['3\n3 2 1\n', '0'], ['3\n1 2 3\n', '2']]),
  catalogQuestion('Find Target in Rotated Values', 'Searching', 'Read distinct values sorted then rotated, followed by target. Print its index or -1.', 'At each binary-search step, determine which half is sorted and whether target lies there.', [['7\n4 5 6 7 0 1 2\n0\n', '4'], ['7\n4 5 6 7 0 1 2\n3\n', '-1'], ['1\n5\n5\n', '0']]),
  catalogQuestion('Find First One in Sorted Binary Values', 'Searching', 'Read a sorted array of zeroes followed by ones. Print the first index of 1, or n if there is none.', 'Binary search for the first position whose value is one.', [['5\n0 0 1 1 1\n', '2'], ['4\n0 0 0 0\n', '4'], ['3\n1 1 1\n', '0']]),
  catalogQuestion('Find Integer Square Root', 'Searching', 'Read non-negative n and print floor of its square root.', 'Binary search for the greatest integer whose square is at most n; use long for squares.', [['17\n', '4'], ['16\n', '4'], ['0\n', '0']]),
  catalogQuestion('Find Kth Smallest Value', 'Sorting', 'Read n integers and one-based k (1 <= k <= n). Print the kth smallest value, counting duplicates.', 'Sort the values and select index k - 1.', [['5\n7 2 9 2 4\n3\n', '4'], ['4\n-1 8 3 0\n1\n', '-1'], ['3\n5 5 5\n2\n', '5']]),
  catalogQuestion('Find Kth Largest Value', 'Sorting', 'Read n integers and one-based k (1 <= k <= n). Print the kth largest value, counting duplicates.', 'Sort descending or select ascending index n - k.', [['5\n7 2 9 2 4\n2\n', '7'], ['4\n-1 8 3 0\n4\n', '-1'], ['3\n5 5 5\n2\n', '5']]),
  catalogQuestion('Count Inversions in Array', 'Arrays', 'Read n values and count pairs i < j where arr[i] is greater than arr[j].', 'Use merge-sort counting or compare all ordered index pairs for small n.', [['5\n2 4 1 3 5\n', '3'], ['3\n1 2 3\n', '0'], ['4\n4 3 2 1\n', '6']]),
  catalogQuestion('Find Median of Odd Length Array', 'Sorting', 'Read an odd number of integers and print the middle value after sorting.', 'Sort ascending and select index n / 2.', [['5\n7 1 9 3 5\n', '5'], ['3\n-2 8 0\n', '0'], ['1\n42\n', '42']]),
  catalogQuestion('Find Median of Even Length Array', 'Sorting', 'Read an even number of integers and print the mean of the two middle sorted values.', 'Sort ascending, then average indices n / 2 - 1 and n / 2 using floating-point division.', [['4\n1 2 3 4\n', '2.5'], ['2\n-1 5\n', '2.0'], ['6\n9 1 4 2 8 3\n', '3.5']]),
  catalogQuestion('Count Rows with Positive Sum', 'Arrays', 'Read rows, columns, and a matrix. Count rows whose sum is greater than zero.', 'Compute each row sum independently and count positive totals.', [['3 2\n1 2\n-4 1\n0 0\n', '1'], ['2 2\n2 3\n1 1\n', '2'], ['2 1\n-1\n-2\n', '0']]),
  catalogQuestion('Count Rows with Negative Sum', 'Arrays', 'Read rows, columns, and a matrix. Count rows whose sum is less than zero.', 'Compute each row sum and count only totals below zero.', [['3 2\n1 2\n-4 1\n0 0\n', '1'], ['2 2\n-2 -3\n1 1\n', '1'], ['2 1\n1\n2\n', '0']]),
  catalogQuestion('Count Rows with Zero Sum', 'Arrays', 'Read rows, columns, and a matrix. Count rows whose sum is exactly zero.', 'Reset the running sum for each row and compare the completed sum with zero.', [['3 2\n1 -1\n2 3\n0 0\n', '2'], ['2 2\n1 2\n3 4\n', '0'], ['1 3\n-1 0 1\n', '1']]),
  catalogQuestion('Count Columns with Zero Sum', 'Arrays', 'Read rows, columns, and a matrix. Count columns whose sum is exactly zero.', 'Reset a sum for each column and add its values across all rows.', [['2 3\n1 2 3\n-1 -2 -3\n', '3'], ['2 2\n1 2\n3 4\n', '0'], ['3 1\n-1\n0\n1\n', '1']]),
  catalogQuestion('Count Matrix Values on Main Diagonal', 'Arrays', 'Read n and an n by n matrix. Count main-diagonal values that are positive.', 'Only positions matrix[i][i] belong to the main diagonal.', [['3\n1 -2 3\n4 5 6\n7 8 -9\n', '2'], ['2\n-1 0\n0 4\n', '1'], ['1\n0\n', '0']]),
]

const questionBatchFinal100More = [
  catalogQuestion('Count Values at Odd Indices', 'Arrays', 'Read n integers and count values at odd zero-based indices.', 'Start at index 1 and advance by two.', [['5\n8 3 6 5 2\n', '2'], ['4\n1 2 3 4\n', '2'], ['1\n7\n', '0']]),
  catalogQuestion('Count Values at Even Indices', 'Arrays', 'Read n integers and count values at even zero-based indices.', 'Visit indices 0, 2, 4, and so on.', [['5\n8 3 6 5 2\n', '3'], ['4\n1 2 3 4\n', '2'], ['1\n7\n', '1']]),
  catalogQuestion('Product of Values at Even Indices', 'Arrays', 'Read n integers and multiply values at even zero-based indices.', 'Initialize the product to one and step through indices by two.', [['5\n2 3 4 5 6\n', '48'], ['4\n-2 7 3 4\n', '-6'], ['1\n9\n', '9']]),
  catalogQuestion('Find First Even Value', 'Arrays', 'Read n integers and print the first even value, or -1 if none exists.', 'Scan left to right and stop at the first value divisible by two.', [['5\n3 7 8 2 4\n', '8'], ['3\n1 3 5\n', '-1'], ['1\n0\n', '0']]),
  catalogQuestion('Find Last Odd Value', 'Arrays', 'Read n integers and print the last odd value, or -1 if absent.', 'Update the saved answer whenever an odd value appears.', [['5\n3 8 7 2 5\n', '5'], ['3\n2 4 6\n', '-1'], ['1\n-3\n', '-3']]),
  catalogQuestion('Count Values Equal to First Element', 'Arrays', 'Read n integers and count how many equal the first element.', 'Save arr[0] and compare every value with it.', [['5\n4 1 4 2 4\n', '3'], ['3\n7 8 9\n', '1'], ['1\n5\n', '1']]),
  catalogQuestion('Replace Negative Values with Zero', 'Arrays', 'Read n integers and print them with negative values replaced by zero.', 'Print zero for values below zero, otherwise preserve the value.', [['5\n-2 0 3 -1 4\n', '0 0 3 0 4'], ['3\n-1 -5 -9\n', '0 0 0'], ['2\n2 3\n', '2 3']]),
  catalogQuestion('Clamp Values to Range', 'Arrays', 'Read n values and bounds low, high. Replace values outside the inclusive range with the nearest bound.', 'Apply the lower and upper bound to each value.', [['5\n-2 0 4 8 12\n1 9\n', '1 1 4 8 9'], ['3\n3 5 7\n0 10\n', '3 5 7'], ['4\n-4 -1 0 1\n0 0\n', '0 0 0 0']]),
  catalogQuestion('Find Minimum Positive Value', 'Arrays', 'Read n integers and print the smallest positive value, or -1 if absent.', 'Ignore zero and negative values.', [['5\n-2 0 7 3 4\n', '3'], ['3\n-1 0 -5\n', '-1'], ['4\n8 2 2 9\n', '2']]),
  catalogQuestion('Find Maximum Negative Value', 'Arrays', 'Read n integers and print the negative value closest to zero, or 0 if none exists.', 'Among negative values, keep the greatest number.', [['5\n-8 0 -2 4 -5\n', '-2'], ['3\n1 2 3\n', '0'], ['4\n-9 -3 -7 -1\n', '-1']]),
  catalogQuestion('Sum Values Divisible by Three', 'Arrays', 'Read n integers and sum values divisible by three.', 'Add a value when its remainder on division by three is zero.', [['5\n1 3 6 8 9\n', '18'], ['4\n-3 2 0 7\n', '-3'], ['3\n1 2 4\n', '0']]),
  catalogQuestion('Count Values Divisible by Five', 'Arrays', 'Read n integers and count values divisible by five.', 'Check whether each value has remainder zero on division by five.', [['5\n10 3 25 -5 7\n', '3'], ['3\n1 2 3\n', '0'], ['4\n0 5 10 15\n', '4']]),
  catalogQuestion('Find Pair with Smallest Sum', 'Arrays', 'Read at least two integers and print the sum of the two smallest values.', 'Track the two minimum values in one scan.', [['5\n7 2 9 -1 4\n', '1'], ['3\n-5 -2 8\n', '-7'], ['2\n4 6\n', '10']]),
  catalogQuestion('Find Pair with Largest Sum', 'Arrays', 'Read at least two integers and print the sum of the two largest values.', 'Track the two maximum values in one scan.', [['5\n7 2 9 -1 4\n', '16'], ['3\n-5 -2 8\n', '6'], ['2\n4 6\n', '10']]),
  catalogQuestion('Count Decreasing Adjacent Pairs', 'Arrays', 'Read n integers and count adjacent pairs where the right value is smaller.', 'Compare arr[i + 1] with arr[i] for each valid pair.', [['5\n5 3 4 1 0\n', '3'], ['3\n1 2 3\n', '0'], ['1\n8\n', '0']]),
  catalogQuestion('Find First Index of Minimum', 'Arrays', 'Read n integers and print the first index of the smallest value.', 'Update the index only when a strictly smaller value appears.', [['5\n4 1 3 1 8\n', '1'], ['3\n-5 -2 -9\n', '2'], ['1\n7\n', '0']]),
  catalogQuestion('Find Last Index of Maximum', 'Arrays', 'Read n integers and print the last index of the largest value.', 'Update the index when a value is greater than or equal to the current maximum.', [['5\n4 9 3 9 1\n', '3'], ['3\n-5 -2 -9\n', '1'], ['1\n7\n', '0']]),
  catalogQuestion('Find Longest Nondecreasing Run', 'Arrays', 'Read n integers and print the longest contiguous run that never decreases.', 'Continue when the current value is at least its predecessor.', [['6\n1 2 2 1 3 4\n', '3'], ['4\n9 7 5 1\n', '1'], ['1\n6\n', '1']]),
  catalogQuestion('Count Unique Adjacent Values', 'Arrays', 'Read n integers and count adjacent pairs with different values.', 'Count each neighboring pair whose values are not equal.', [['5\n1 1 2 3 3\n', '2'], ['3\n4 4 4\n', '0'], ['1\n9\n', '0']]),
  catalogQuestion('Interleave Three Arrays', 'Arrays', 'Read n then three arrays of length n. Print values alternating from each array.', 'For each index, print one value from each input array.', [['2\n1 2\n3 4\n5 6\n', '1 3 5 2 4 6'], ['1\n7\n8\n9\n', '7 8 9'], ['2\n-1 0\n2 3\n4 5\n', '-1 2 4 0 3 5']]),
  catalogQuestion('Count Values Greater than Previous', 'Arrays', 'Read n integers and count values greater than the immediately previous value.', 'Start comparing at index one.', [['5\n1 3 2 5 4\n', '2'], ['4\n4 3 2 1\n', '0'], ['1\n8\n', '0']]),
  catalogQuestion('Count Values Smaller than Previous', 'Arrays', 'Read n integers and count values smaller than the immediately previous value.', 'Start at index one and compare with arr[i - 1].', [['5\n1 3 2 5 4\n', '2'], ['4\n1 2 3 4\n', '0'], ['1\n8\n', '0']]),
  catalogQuestion('Find First Repeated Adjacent Value', 'Arrays', 'Read n integers and print the first value equal to its immediate predecessor, or -1.', 'Scan from index one and stop on the first equal neighboring pair.', [['6\n1 2 2 3 3 4\n', '2'], ['4\n1 2 3 4\n', '-1'], ['3\n7 7 8\n', '7']]),
  catalogQuestion('Collapse Consecutive Equal Array Values', 'Arrays', 'Read n integers and print one value from each consecutive equal run.', 'Print the first value and later values only when they differ from their predecessor.', [['7\n1 1 2 2 2 3 1\n', '1 2 3 1'], ['4\n5 5 5 5\n', '5'], ['3\n1 2 3\n', '1 2 3']]),
  catalogQuestion('Find First Pair Difference K', 'Arrays', 'Read n integers and non-negative k. Print true if any pair has absolute difference k.', 'Compare each pair of indices once.', [['5\n1 5 3 8 2\n2\n', 'true'], ['3\n1 4 9\n2\n', 'false'], ['3\n7 7 1\n0\n', 'true']]),
  catalogQuestion('Count Pairs with Difference K', 'Arrays', 'Read n integers and k. Count pairs of indices with absolute difference k.', 'Compare each pair exactly once.', [['5\n1 5 3 8 2\n2\n', '3'], ['3\n1 4 9\n2\n', '0'], ['3\n7 7 1\n0\n', '1']]),
  catalogQuestion('Find Smallest Missing Positive', 'Arrays', 'Read n integers and print the smallest positive integer not present.', 'Put positive values in a set, then scan upward from one.', [['5\n3 4 -1 1 2\n', '5'], ['3\n1 2 0\n', '3'], ['4\n7 8 9 11\n', '1']]),
  catalogQuestion('Find Most Frequent Value', 'Arrays', 'Read n integers and print the most frequent; ties choose the smaller value.', 'Count frequencies and break equal-frequency ties by numeric order.', [['6\n4 2 4 2 2 4\n', '2'], ['5\n7 1 3 5 9\n', '1'], ['4\n-1 -1 2 2\n', '-1']]),
  catalogQuestion('Find Least Frequent Value', 'Arrays', 'Read n integers and print the least frequent; ties choose the smaller value.', 'Count frequencies and choose the smallest among values with minimum frequency.', [['6\n4 2 4 2 2 4\n', '2'], ['5\n7 1 3 5 9\n', '1'], ['4\n-1 -1 2 2\n', '-1']]),
  catalogQuestion('Count Values Appearing Once', 'Arrays', 'Read n integers and count values that occur exactly once.', 'Build a frequency map and count frequencies equal to one.', [['6\n1 2 1 3 4 4\n', '2'], ['4\n7 7 7 7\n', '0'], ['3\n-1 0 1\n', '3']]),
  catalogQuestion('Print Distinct Values in First-Occurrence Order', 'Arrays', 'Read n integers and print each distinct value at its first occurrence.', 'Keep a set of seen values and output only new values.', [['6\n1 2 1 3 2 4\n', '1 2 3 4'], ['4\n7 7 7 7\n', '7'], ['3\n-1 0 1\n', '-1 0 1']]),
  catalogQuestion('Count Values Missing from Second Array', 'Arrays', 'Read two arrays and count distinct values in the first array absent from the second.', 'Use a set for the second array and avoid counting first-array duplicates twice.', [['5\n1 2 2 3 4\n3\n2 4 7\n', '2'], ['3\n1 3 5\n2\n1 3\n', '1'], ['3\n7 7 2\n2\n7 2\n', '0']]),
  catalogQuestion('Count Values Only in One Array', 'Arrays', 'Read two arrays and count distinct values occurring in exactly one array.', 'Build sets and count their symmetric difference.', [['4\n1 2 3 4\n3\n3 4 5\n', '3'], ['2\n1 2\n2\n1 2\n', '0'], ['3\n1 1 2\n2\n2 3\n', '2']]),
  catalogQuestion('Find Sum of Common Distinct Values', 'Arrays', 'Read two arrays and sum distinct values appearing in both.', 'Intersect sets so duplicate inputs do not add values repeatedly.', [['5\n1 2 2 3 4\n4\n2 2 4 5\n', '6'], ['3\n1 3 5\n2\n2 4\n', '0'], ['3\n7 7 2\n3\n7 2 2\n', '9']]),
  catalogQuestion('Find Maximum Common Value', 'Arrays', 'Read two arrays and print their greatest shared value, or -1.', 'Use a set for membership and track the greatest match.', [['4\n1 5 7 9\n3\n2 7 8\n', '7'], ['3\n1 3 5\n2\n2 4\n', '-1'], ['3\n-4 0 8\n2\n-4 0\n', '0']]),
  catalogQuestion('Find Minimum Common Value', 'Arrays', 'Read two arrays and print their smallest shared value, or -1.', 'Use a set for membership and track the smallest match.', [['4\n1 5 7 9\n3\n2 7 8\n', '7'], ['3\n1 3 5\n2\n2 4\n', '-1'], ['3\n-4 0 8\n2\n-4 0\n', '-4']]),
  catalogQuestion('Merge Arrays Alternating from Ends', 'Arrays', 'Read two arrays and alternate first from A, last from B, second from A, second-last from B.', 'Use an increasing index for A and a decreasing index for B.', [['3\n1 2 3\n3\n4 5 6\n', '1 6 2 5 3 4'], ['2\n7 8\n1\n9\n', '7 9 8'], ['1\n-1\n2\n3 4\n', '-1 4 3']]),
  catalogQuestion('Count Sorted Adjacent Equal Pairs', 'Arrays', 'Read a nondecreasing array and count adjacent equal pairs.', 'Count each i where arr[i] equals arr[i - 1].', [['6\n1 1 2 2 2 5\n', '3'], ['4\n1 2 3 4\n', '0'], ['3\n7 7 7\n', '2']]),
  catalogQuestion('Find First Position Where Array Drops', 'Arrays', 'Read n values and print first index i > 0 where arr[i] < arr[i - 1], or -1.', 'Scan from index one and stop at the first decrease.', [['5\n1 2 5 3 4\n', '3'], ['4\n1 2 3 4\n', '-1'], ['3\n5 4 3\n', '1']]),
  catalogQuestion('Count Breaks in Increasing Order', 'Arrays', 'Read n values and count adjacent positions where the sequence decreases.', 'Count indices i > 0 where arr[i] is less than arr[i - 1].', [['6\n1 3 2 5 4 6\n', '2'], ['4\n1 2 3 4\n', '0'], ['3\n5 4 3\n', '2']]),
  catalogQuestion('Count Words Longer than K', 'Strings', 'Read n words and integer k. Count words whose lengths are greater than k.', 'Compare every word length with k using a strict greater-than check.', [['4 3\ncat java code lens\n', '2'], ['3 5\nhello world coding\n', '1'], ['2 1\na bb\n', '1']]),
  catalogQuestion('Find Longest Word', 'Strings', 'Read n words and print the longest; ties choose the earliest.', 'Update only when a strictly longer word appears.', [['4\ncat banana apple kiwi\n', 'banana'], ['3\none two six\n', 'one'], ['1\nhello\n', 'hello']]),
  catalogQuestion('Find Shortest Word', 'Strings', 'Read n words and print the shortest; ties choose the earliest.', 'Update only when a strictly shorter word appears.', [['4\npear a fig banana\n', 'a'], ['3\none two six\n', 'one'], ['1\nhello\n', 'hello']]),
  catalogQuestion('Count Words Ending with S', 'Strings', 'Read n words and count those ending with lowercase s.', 'Check the final character of each non-empty word.', [['4\nwords code lens class\n', '3'], ['3\ncat dog bird\n', '0'], ['2\nthis is\n', '2']]),
  catalogQuestion('Count Words with Repeated Letters', 'Strings', 'Read n lowercase words and count words containing a repeated character.', 'Use a fresh set for each word and detect repeated insertions.', [['4\napple cat book dog\n', '2'], ['3\na b c\n', '0'], ['2\nlevel noon\n', '2']]),
  catalogQuestion('Move Digits to End of Text', 'Strings', 'Read an alphanumeric token and print letters first then digits, preserving order.', 'Make one pass for letters and another for digits.', [['a1b2c3\n', 'abc123'], ['123abc\n', 'abc123'], ['hello\n', 'hello']]),
  catalogQuestion('Count Uppercase and Lowercase Letters', 'Strings', 'Read a token and print uppercase count followed by lowercase count.', 'Inspect each character’s case and update its counter.', [['JaVa123\n', '2 2'], ['HELLO\n', '5 0'], ['code\n', '0 4']]),
  catalogQuestion('Count Character Transitions', 'Strings', 'Read a token and count positions where a character differs from its predecessor.', 'Begin at index one and count changes from the previous character.', [['aaabbcca\n', '3'], ['aaaa\n', '0'], ['abc\n', '2']]),
  catalogQuestion('Print Characters at Even Positions', 'Strings', 'Read a word and print characters at zero-based even indices.', 'Visit indices 0, 2, 4, and so on.', [['abcdef\n', 'ace'], ['hello\n', 'hlo'], ['a\n', 'a']]),
  catalogQuestion('Print Characters at Odd Positions', 'Strings', 'Read a word and print characters at zero-based odd indices.', 'Visit indices 1, 3, 5, and so on.', [['abcdef\n', 'bdf'], ['hello\n', 'el'], ['a\n', '']]),
  catalogQuestion('Duplicate Every Character', 'Strings', 'Read a word and print each character twice in sequence.', 'Append every input character two times.', [['cat\n', 'ccaatt'], ['A1\n', 'AA11'], ['x\n', 'xx']]),
  catalogQuestion('Insert Dash Between Characters', 'Strings', 'Read a word and place a dash between neighboring characters.', 'Append a dash before each character except the first.', [['code\n', 'c-o-d-e'], ['a\n', 'a'], ['abc\n', 'a-b-c']]),
  catalogQuestion('Repeat Word K Times', 'Strings', 'Read a word and non-negative k. Print the word repeated k times without separators.', 'Append the word exactly k times.', [['hi 3\n', 'hihihi'], ['x 1\n', 'x'], ['go 0\n', '']]),
  catalogQuestion('Count Distinct Letters Ignoring Case', 'Strings', 'Read a token and count distinct English letters, ignoring case.', 'Convert letters to lowercase and store them in a set.', [['CodeLens\n', '7'], ['AaBb\n', '2'], ['123!!\n', '0']]),
  catalogQuestion('Check Pangram Alphabet Coverage', 'Strings', 'Read a sentence and print true if it contains every English letter, ignoring case.', 'Mark letters a through z and verify all 26 were found.', [['thequickbrownfoxjumpsoverthelazydog\n', 'true'], ['hello world\n', 'false'], ['abcdefghijklmnopqrstuvwxyz\n', 'true']]),
  catalogQuestion('Count Alphabet Position Sum', 'Strings', 'Read a lowercase word and sum letter positions a=1 through z=26.', 'For each character calculate character - a + 1.', [['abc\n', '6'], ['z\n', '26'], ['java\n', '30']]),
  catalogQuestion('Find First Digit in Token', 'Strings', 'Read one token and print its first digit, or # if none exists.', 'Scan left to right and stop at the first digit.', [['ab4c2\n', '4'], ['hello\n', '#'], ['7abc\n', '7']]),
  catalogQuestion('Find Last Digit in Token', 'Strings', 'Read one token and print its last digit, or # if none exists.', 'Scan the entire token and save each digit encountered.', [['ab4c2\n', '2'], ['hello\n', '#'], ['7abc\n', '7']]),
  catalogQuestion('Find First Mismatch Position', 'Strings', 'Read two equal-length words and print the first differing index, or -1.', 'Compare matching positions and stop at the first mismatch.', [['coding ceding\n', '2'], ['java java\n', '-1'], ['abc axc\n', '1']]),
  catalogQuestion('Count Matching Characters at Same Positions', 'Strings', 'Read two equal-length words and count positions with matching characters.', 'Compare corresponding indices from zero through length minus one.', [['code cove\n', '3'], ['abc xyz\n', '0'], ['same same\n', '4']]),
  catalogQuestion('Count Different Characters at Same Positions', 'Strings', 'Read two equal-length words and count positions with different characters.', 'Count indices where the characters do not match.', [['code cove\n', '1'], ['abc xyz\n', '3'], ['same same\n', '0']]),
  catalogQuestion('Check Two Words Share First Letter', 'Strings', 'Read two words and compare their first letters ignoring case.', 'Convert both first characters to the same case before comparison.', [['Java journey\n', 'true'], ['Code java\n', 'false'], ['apple Apricot\n', 'true']]),
  catalogQuestion('Check Two Words Share Last Letter', 'Strings', 'Read two words and compare their final letters ignoring case.', 'Compare the last character of each word after case normalization.', [['Java area\n', 'true'], ['code lens\n', 'false'], ['cat BAT\n', 'true']]),
  catalogQuestion('Convert Lowercase to Uppercase Manually', 'Strings', 'Read a lowercase English word and print uppercase using character arithmetic.', 'Subtract the alphabet case offset from each lowercase character.', [['hello\n', 'HELLO'], ['java\n', 'JAVA'], ['a\n', 'A']]),
  catalogQuestion('Convert Uppercase to Lowercase Manually', 'Strings', 'Read an uppercase English word and print lowercase using character arithmetic.', 'Add the alphabet case offset to each uppercase character.', [['HELLO\n', 'hello'], ['JAVA\n', 'java'], ['Z\n', 'z']]),
  catalogQuestion('Count Numbers in Text Token', 'Strings', 'Read a token containing letters and digits and count digit characters.', 'Use Character.isDigit on every character.', [['a1b23\n', '3'], ['hello\n', '0'], ['2026\n', '4']]),
  catalogQuestion('Sum Numeric Characters in Token', 'Strings', 'Read a token of letters and digits. Sum the numeric value of each digit.', 'For each digit c, add c - 0.', [['a1b23\n', '6'], ['hello\n', '0'], ['2026\n', '10']]),
  catalogQuestion('Reverse Digits Preserving Sign', 'Math', 'Read an integer and print its digits reversed, preserving sign and dropping leading zeroes.', 'Reverse the absolute value, then restore the original sign.', [['-1230\n', '-321'], ['405\n', '504'], ['0\n', '0']]),
  catalogQuestion('Count Trailing Zero Digits', 'Math', 'Read a non-negative integer and count zeroes at the end; zero has one trailing zero.', 'Divide by ten while the last digit is zero.', [['12000\n', '3'], ['1050\n', '1'], ['7\n', '0']]),
  catalogQuestion('Check Number is Increasing by Digits', 'Math', 'Read a non-negative integer and check whether digits from left to right never decrease.', 'Compare each digit in the decimal string with its predecessor.', [['12339\n', 'true'], ['132\n', 'false'], ['7\n', 'true']]),
  catalogQuestion('Check Number is Decreasing by Digits', 'Math', 'Read a non-negative integer and check whether digits from left to right never increase.', 'Compare each digit in the decimal string with its predecessor.', [['97520\n', 'true'], ['123\n', 'false'], ['7\n', 'true']]),
  catalogQuestion('Count Digit Changes', 'Math', 'Read a non-negative integer and count adjacent digit positions that differ.', 'Compare neighboring characters in the number’s decimal form.', [['12230\n', '2'], ['777\n', '0'], ['0\n', '0']]),
  catalogQuestion('Find Largest Digit', 'Math', 'Read a non-negative integer and print its largest decimal digit.', 'Extract digits with remainder ten and keep the maximum.', [['5382\n', '8'], ['0\n', '0'], ['111\n', '1']]),
  catalogQuestion('Find Smallest Digit', 'Math', 'Read a non-negative integer and print its smallest decimal digit.', 'Extract digits and keep the minimum.', [['5382\n', '2'], ['0\n', '0'], ['111\n', '1']]),
  catalogQuestion('Count Even Digits', 'Math', 'Read a non-negative integer and count even decimal digits, including zero.', 'Count a digit when digit % 2 equals zero.', [['1023456\n', '4'], ['13579\n', '0'], ['0\n', '1']]),
  catalogQuestion('Find Product of Odd Digits', 'Math', 'Read a positive integer and multiply only its odd digits; print one if there are none.', 'Extract digits and multiply those with odd remainder.', [['1352\n', '15'], ['2468\n', '1'], ['707\n', '7']]),
  catalogQuestion('Sum of Even Digits', 'Math', 'Read a non-negative integer and print the sum of its even digits.', 'Add an extracted digit only when it is divisible by two.', [['123456\n', '12'], ['13579\n', '0'], ['0\n', '0']]),
  catalogQuestion('Count Occurrences of Digit', 'Math', 'Read a non-negative integer and digit d. Count occurrences of d.', 'Inspect each decimal digit and compare it with d.', [['10020 0\n', '3'], ['7777 7\n', '4'], ['123 9\n', '0']]),
  catalogQuestion('Find Nearest Multiple Above', 'Math', 'Read n and positive k. Print the smallest multiple of k at least n.', 'Round upward to a multiple; if n is already divisible, return n.', [['17 5\n', '20'], ['20 5\n', '20'], ['1 7\n', '7']]),
  catalogQuestion('Find Nearest Multiple Below', 'Math', 'Read n and positive k. Print the largest multiple of k no greater than n.', 'Integer division finds the lower multiple.', [['17 5\n', '15'], ['20 5\n', '20'], ['6 7\n', '0']]),
  catalogQuestion('Count Multiples of K up to N', 'Math', 'Read non-negative n and positive k. Count positive multiples of k no greater than n.', 'The count is integer division n / k.', [['20 6\n', '3'], ['5 8\n', '0'], ['10 2\n', '5']]),
  catalogQuestion('Count Perfect Squares in Range', 'Math', 'Read low and high inclusive and count perfect squares in the interval.', 'Count integer roots whose squares lie within the bounds.', [['1 20\n', '4'], ['5 15\n', '1'], ['2 3\n', '0']]),
  catalogQuestion('Sum Perfect Squares up to N', 'Math', 'Read n and sum all positive perfect squares no greater than n.', 'Add root * root while the square remains within n.', [['10\n', '14'], ['1\n', '1'], ['0\n', '0']]),
  catalogQuestion('Calculate Factorial Digit Sum', 'Math', 'Read n from 0 through 20 and print the digit sum of n factorial.', 'Compute factorial, then add its decimal digits.', [['5\n', '3'], ['0\n', '1'], ['10\n', '27']]),
  catalogQuestion('Count Factors of Five in N Factorial', 'Math', 'Read n and count factors of five in n factorial.', 'Add n / 5, n / 25, n / 125, and so on.', [['25\n', '6'], ['4\n', '0'], ['100\n', '24']]),
  catalogQuestion('Count Steps to Reduce to Zero', 'Math', 'Read n. Subtract one when odd and divide by two when even until zero; print operation count.', 'Apply the stated operation and count each step.', [['14\n', '6'], ['0\n', '0'], ['1\n', '1']]),
  catalogQuestion('Collatz Sequence Length', 'Math', 'Read positive n. Apply n/2 when even and 3n+1 when odd until 1; print step count.', 'Count transformations but do not count the starting value.', [['6\n', '8'], ['1\n', '0'], ['3\n', '7']]),
  catalogQuestion('Find GCD of Three Values', 'Math', 'Read three non-negative integers and print their greatest common divisor.', 'Compute gcd(gcd(a,b),c) using Euclid’s algorithm.', [['12 18 30\n', '6'], ['7 13 5\n', '1'], ['20 0 40\n', '20']]),
  catalogQuestion('Find Quotient and Remainder', 'Math', 'Read non-negative a and positive b. Print integer quotient and remainder.', 'Integer division gives quotient; modulo gives remainder.', [['17 5\n', '3 2'], ['20 4\n', '5 0'], ['3 7\n', '0 3']]),
  catalogQuestion('Convert Hours to Minutes', 'Math', 'Read hours and remaining minutes. Print the total minutes.', 'Multiply hours by 60 and add the remaining minutes.', [['2 15\n', '135'], ['0 59\n', '59'], ['1 0\n', '60']]),
  catalogQuestion('Convert Weeks to Days', 'Math', 'Read weeks and extra days and print the total days.', 'Multiply weeks by seven and add days.', [['2 3\n', '17'], ['0 6\n', '6'], ['1 0\n', '7']]),
  catalogQuestion('Calculate Simple Interest', 'Math', 'Read principal, annual rate percentage, and years. Print simple interest.', 'Calculate principal * rate * years / 100 using floating point.', [['1000 5 2\n', '100.0'], ['500 0 4\n', '0.0'], ['200 10 1\n', '20.0']]),
  catalogQuestion('Calculate Area of Triangle', 'Math', 'Read base and height and print half their product as a decimal.', 'Use floating point for base * height / 2.', [['4 5\n', '10.0'], ['3 3\n', '4.5'], ['10 2\n', '10.0']]),
  catalogQuestion('Calculate Circle Circumference', 'Math', 'Read radius and print circumference using pi = 3.14.', 'Calculate 2 * 3.14 * radius.', [['1\n', '6.28'], ['2\n', '12.56'], ['0\n', '0.0']]),
  catalogQuestion('Find Days Until Sunday', 'Math', 'Read day number from 1 Monday through 7 Sunday. Print days until Sunday.', 'Subtract the day number from seven.', [['1\n', '6'], ['5\n', '2'], ['7\n', '0']]),
  catalogQuestion('Count Leap Years in Interval', 'Math', 'Read start and end years inclusive. Count leap years in that range.', 'Apply the Gregorian leap-year rule to each year.', [['1996 2004\n', '3'], ['1899 1901\n', '0'], ['2000 2000\n', '1']]),
  catalogQuestion('Find Sum of First Matrix Row', 'Arrays', 'Read a matrix and print the sum of its first row.', 'Add all columns in row zero.', [['2 3\n1 2 3\n4 5 6\n', '6'], ['1 2\n-1 5\n', '4'], ['3 1\n7\n8\n9\n', '7']]),
  catalogQuestion('Find Sum of Last Matrix Column', 'Arrays', 'Read a matrix and print the sum of its last column.', 'Use column index columns - 1 for every row.', [['2 3\n1 2 3\n4 5 6\n', '9'], ['3 1\n7\n8\n9\n', '24'], ['1 2\n-1 5\n', '5']]),
  catalogQuestion('Find Matrix Diagonal Difference', 'Arrays', 'Read n and a square matrix. Print the absolute difference between diagonal sums.', 'Sum both diagonals separately, then take the absolute difference.', [['3\n1 2 3\n4 5 6\n7 8 9\n', '0'], ['2\n1 2\n3 4\n', '0'], ['3\n1 0 0\n0 5 0\n0 0 9\n', '10']]),
  catalogQuestion('Count Rows Containing a Negative', 'Arrays', 'Read a matrix and count rows containing at least one negative value.', 'Count each row once if any cell in it is negative.', [['3 3\n1 2 3\n4 -2 6\n-1 8 9\n', '2'], ['2 2\n1 2\n3 4\n', '0'], ['1 2\n-1 -2\n', '1']]),
]

// New questions are data-driven: each entry carries its own prompt and tests.
// The backend uses these tests only when no curated server-side suite exists.

const additionalQuestions = [
  {
    title: 'Sum of Array Elements', topic: 'Arrays', difficulty: 'Easy',
    description: 'Read n integers and print their total sum.',
    hint: 'Keep a running total and add each input value once.',
    tests: [
      { input: '5\n1 2 3 4 5\n', expectedOutput: '15' },
      { input: '4\n-2 7 0 3\n', expectedOutput: '8' },
      { input: '1\n42\n', expectedOutput: '42' },
    ],
  },
  {
    title: 'Count Even Numbers', topic: 'Arrays', difficulty: 'Easy',
    description: 'Read an integer array and print how many values are even.',
    hint: 'A number is even when its remainder after division by 2 is zero.',
    tests: [
      { input: '5\n1 2 3 4 6\n', expectedOutput: '3' },
      { input: '4\n-2 7 0 3\n', expectedOutput: '2' },
      { input: '3\n1 3 5\n', expectedOutput: '0' },
    ],
  },
  {
    title: 'Find the Largest Element', topic: 'Arrays', difficulty: 'Easy',
    description: 'Read n integers and print the largest value.',
    hint: 'Start with one array value as the largest, then compare every remaining value.',
    tests: [
      { input: '5\n3 9 2 11 4\n', expectedOutput: '11' },
      { input: '4\n-8 -2 -10 -4\n', expectedOutput: '-2' },
      { input: '1\n42\n', expectedOutput: '42' },
    ],
  },
  {
    title: 'Linear Search', topic: 'Searching', difficulty: 'Easy',
    description: 'Read n integers and a target. Print the first index containing the target, or -1 if absent.',
    hint: 'Check each value from left to right and stop at the first match.',
    tests: [
      { input: '5\n4 8 2 9 1\n9\n', expectedOutput: '3' },
      { input: '4\n5 6 7 8\n3\n', expectedOutput: '-1' },
      { input: '3\n2 2 4\n2\n', expectedOutput: '0' },
    ],
  },
  {
    title: 'Count Vowels', topic: 'Strings', difficulty: 'Easy',
    description: 'Read one word and print the number of English vowels in it, ignoring letter case.',
    hint: 'Convert each character to lowercase, then check whether it is a, e, i, o, or u.',
    tests: [
      { input: 'Education\n', expectedOutput: '5' },
      { input: 'rhythm\n', expectedOutput: '0' },
      { input: 'AEIOU\n', expectedOutput: '5' },
    ],
  },
  {
    title: 'Factorial', topic: 'Math', difficulty: 'Easy',
    description: 'Read a non-negative integer n and print n factorial. The input is at most 20.',
    hint: 'Multiply the values from 1 through n. Remember that 0! equals 1.',
    tests: [
      { input: '5\n', expectedOutput: '120' },
      { input: '0\n', expectedOutput: '1' },
      { input: '10\n', expectedOutput: '3628800' },
    ],
  },
  {
    title: 'Prime Number Check', topic: 'Math', difficulty: 'Easy',
    description: 'Read an integer and print true if it is prime, otherwise print false.',
    hint: 'Numbers below 2 are not prime. Check possible divisors up to the square root.',
    tests: [
      { input: '7\n', expectedOutput: 'true' },
      { input: '1\n', expectedOutput: 'false' },
      { input: '21\n', expectedOutput: 'false' },
    ],
  },
  {
    title: 'Palindrome Number', topic: 'Math', difficulty: 'Easy',
    description: 'Read a non-negative integer and print true if its digits read the same forward and backward.',
    hint: 'Reverse the digits or compare matching digits from both ends.',
    tests: [
      { input: '121\n', expectedOutput: 'true' },
      { input: '123\n', expectedOutput: 'false' },
      { input: '7\n', expectedOutput: 'true' },
    ],
  },
  {
    title: 'Greatest Common Divisor', topic: 'Math', difficulty: 'Easy',
    description: 'Read two non-negative integers and print their greatest common divisor.',
    hint: 'Use the Euclidean algorithm: replace (a, b) with (b, a % b) until b is zero.',
    tests: [
      { input: '12 18\n', expectedOutput: '6' },
      { input: '7 13\n', expectedOutput: '1' },
      { input: '20 0\n', expectedOutput: '20' },
    ],
  },
  {
    title: 'Sum of Digits', topic: 'Math', difficulty: 'Easy',
    description: 'Read a non-negative integer and print the sum of its decimal digits.',
    hint: 'The last digit is n % 10. Remove it with integer division by 10.',
    tests: [
      { input: '5382\n', expectedOutput: '18' },
      { input: '0\n', expectedOutput: '0' },
      { input: '10001\n', expectedOutput: '2' },
    ],
  },
  {
    title: 'FizzBuzz', topic: 'Math', difficulty: 'Easy',
    description: 'Read n and print values from 1 to n separated by spaces. Print Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for both.',
    hint: 'Check divisibility by both 3 and 5 before checking each one separately.',
    tests: [
      { input: '5\n', expectedOutput: '1 2 Fizz 4 Buzz' },
      { input: '15\n', expectedOutput: '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz' },
      { input: '1\n', expectedOutput: '1' },
    ],
  },
  ...questionBatch50,
  ...questionBatchNext50,
  ...questionBatchFinal100,
  ...questionBatchFinal100More,
  ...questionBatchExtra100,
  ...questionBatchExtra100B,
]

const fixItExercises = [
  {
    id: 'comparison',
    title: "'=' instead of '=='",
    topic: 'Comparison',
    prompt: 'This condition should check whether the sum equals target.',
    hint: "In an if condition, one symbol assigns a value. Which operator compares two values?",
    explanation: "'=' assigns a value. '==' compares two values. The condition now checks whether the sum equals target.",
    code: `public class Main {
    public static void main(String[] args) {
        int a = 4;
        int b = 5;
        int target = 9;

        if (a + b = target) {
            System.out.println("Found");
        }
    }
}`,
    check: (value) => /if\s*\(\s*a\s*\+\s*b\s*==\s*target\s*\)/.test(value),
    failure: "The condition still doesn't compare the sum with target. Use the equality comparison operator there.",
  },
  {
    id: 'bubble-sort',
    title: 'Wrong Bubble Sort direction',
    topic: 'Sorting',
    prompt: 'Make this comparison sort the numbers in ascending order.',
    hint: 'For ascending order, when should the left value move to the right?',
    explanation: 'Ascending Bubble Sort swaps adjacent values when the left value is greater than the right value.',
    code: `public class Main {
    public static void main(String[] args) {
        int[] arr = {5, 1, 4};

        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - 1 - i; j++) {
                if (arr[j] < arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}`,
    check: (value) => /if\s*\(\s*arr\s*\[\s*j\s*]\s*>\s*arr\s*\[\s*j\s*\+\s*1\s*]\s*\)/.test(value),
    failure: 'Check the comparison sign. Your current condition moves smaller values to the left or right in the wrong order for ascending sort.',
  },
  {
    id: 'array-bound',
    title: 'Array loop boundary',
    topic: 'Arrays',
    prompt: 'Fix the loop so it visits every valid array index without going past the end.',
    hint: 'An array of length 3 has indices 0, 1, and 2. Should the loop include index 3?',
    explanation: 'Array indices end at length - 1. Use i < nums.length so the last visited index is nums.length - 1.',
    code: `public class Main {
    public static void main(String[] args) {
        int[] nums = {7, 8, 9};

        for (int i = 0; i <= nums.length; i++) {
            System.out.println(nums[i]);
        }
    }
}`,
    check: (value) => /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*nums\.length\s*;/.test(value),
    failure: 'The loop can still reach an index outside the array. Use a strict less-than comparison with nums.length.',
  },
  {
    id: 'two-sum-return',
    title: 'Keep searching after a Two Sum pair',
    topic: 'Two Sum',
    prompt: 'Stop the search after printing the first matching pair.',
    hint: 'After printing the answer, what statement ends the whole method immediately?',
    explanation: 'Without return, both loops keep searching and may print more matching pairs. return stops the method after the first answer.',
    code: `public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 4, 2, 3};
        int target = 5;

        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    System.out.println(i + " " + j);
                }
            }
        }
    }
}`,
    check: (value) => /System\.out\.println\s*\([^)]*\)\s*;[\s\S]*?\breturn\s*;[\s\S]*?\n\s*}/.test(value),
    failure: 'The matching block still prints and then continues. Add return; immediately after printing the pair.',
  },
]

const makeStarter = (title, topic, difficulty) => `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Problem: ${title}
        // Topic: ${topic}
        // Difficulty: ${difficulty}

        // Write your solution here

        sc.close();
    }
}`

const questionData = [
  ...questionTitles.map(([title, topic, difficulty], index) => ({
    id: index + 1,
    title,
    topic,
    difficulty,
    description: questionGoals[title] || `Implement ${title} for the given ${topic.toLowerCase()} problem. Return or print the requested result and handle boundary cases.`,
    exampleInput: questionSamples[title]?.[0] || 'No sample input is configured for this question yet.',
    exampleOutput: questionSamples[title]?.[1] || 'No sample output is configured for this question yet.',
    constraints: `Difficulty: ${difficulty}. Consider empty or smallest valid input, duplicates, and boundary values for ${topic.toLowerCase()}.`,
    starter: makeStarter(title, topic, difficulty),
    hint: `For ${title}, identify what information must be tracked as you process the input. Choose a ${topic.toLowerCase()} approach that fits the required result and complexity.`,
    thinkingQuestion: `What is the smallest valid input for ${title}, and how should duplicates or boundary values behave?`,
  })),
  ...additionalQuestions.map((question, index) => ({
    id: questionTitles.length + index + 1,
    ...question,
    exampleInput: question.tests[0].input,
    exampleOutput: question.tests[0].expectedOutput,
    constraints: `Difficulty: ${question.difficulty}. Use the input format shown in the examples.`,
    starter: makeStarter(question.title, question.topic, question.difficulty),
    thinkingQuestion: `What should happen for the smallest input to ${question.title}?`,
    testCases: question.tests,
  })),
]

const testedQuestionCount = questionData.length

function parseStoredResult(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value
  if (typeof value !== 'string' || !value.trim()) return {}
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

const initialCode = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Select a question and click "Load Question into Editor"

        sc.close();
    }
}`

function App() {
  const [selectedTopic, setSelectedTopic] = useState('All Topics')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All Levels')
  const [searchText, setSearchText] = useState('')
  const [selectedId, setSelectedId] = useState(1)
  const [code, setCode] = useState(initialCode)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [databaseStatus, setDatabaseStatus] = useState('')
  const [authToken, setAuthToken] = useState(() => localStorage.getItem('codelens-auth-token') || '')
  const [currentUser, setCurrentUser] = useState(null)
  const [authChecking, setAuthChecking] = useState(() => Boolean(localStorage.getItem('codelens-auth-token')))
  const [authMode, setAuthMode] = useState('login')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [authError, setAuthError] = useState('')
  const [history, setHistory] = useState([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historyError, setHistoryError] = useState('')
  const [loadedAttemptTitle, setLoadedAttemptTitle] = useState('')
  const [adminOpen, setAdminOpen] = useState(false)
  const [adminUsers, setAdminUsers] = useState([])
  const [adminLogins, setAdminLogins] = useState([])
  const [adminLoading, setAdminLoading] = useState(false)
  const [adminError, setAdminError] = useState('')
  const [fixItOpen, setFixItOpen] = useState(false)
  const [fixItId, setFixItId] = useState(fixItExercises[0].id)
  const [fixItCode, setFixItCode] = useState(fixItExercises[0].code)
  const [fixItResult, setFixItResult] = useState(null)
  const [fixItHintVisible, setFixItHintVisible] = useState(false)

  const historyInsights = useMemo(() => {
    const patternCounts = new Map()
    let passedTests = 0
    let totalTests = 0
    let failedAttempts = 0
    const topics = new Map()

    history.forEach((attempt) => {
      const analysisResult = parseStoredResult(attempt.analysisResult)
      const executionResult = parseStoredResult(attempt.executionResult)
      const tests = Array.isArray(executionResult.testCases) ? executionResult.testCases : []
      const attemptTotal = Number(executionResult.totalTests ?? tests.length)
      const attemptPassed = Number(
        executionResult.passedTests ?? tests.filter((test) => test.passed === true).length,
      )
      totalTests += attemptTotal
      passedTests += attemptPassed

      const catalogQuestion = questionData.find((question) => question.title === attempt.questionTitle)
      const topic = attempt.questionTopic && attempt.questionTopic !== 'Other'
        ? attempt.questionTopic
        : catalogQuestion?.topic || 'Other'
      const topicStats = topics.get(topic) || { topic, attempts: 0, passedTests: 0, totalTests: 0, completed: 0 }
      topicStats.attempts += 1
      topicStats.passedTests += attemptPassed
      topicStats.totalTests += attemptTotal
      if (attemptTotal > 0 && attemptPassed === attemptTotal) topicStats.completed += 1
      topics.set(topic, topicStats)

      const compilationFailed = executionResult.compilationFailed === true
      const attemptFailed = compilationFailed || executionResult.success === false ||
        (attemptTotal > 0 && attemptPassed < attemptTotal)
      if (attemptFailed) failedAttempts += 1

      const issues = Array.isArray(analysisResult.issues)
        ? analysisResult.issues
        : Array.isArray(analysisResult.errors) ? analysisResult.errors : []
      const attemptPatterns = new Set()

      issues.forEach((issue) => {
        const label = typeof issue === 'string'
          ? issue.trim()
          : String(issue.title || issue.type || issue.message || '').trim()
        if (label) attemptPatterns.add(label)
      })

      if (compilationFailed) {
        attemptPatterns.add('Compilation errors')
      } else if (attemptFailed && attemptPatterns.size === 0) {
        const executionHint = String(executionResult.hint || '')
        attemptPatterns.add(executionHint.startsWith('Bubble Sort mistake:')
          ? 'Bubble Sort mistake'
          : 'Failed challenge tests')
      }

      attemptPatterns.forEach((label) => {
        patternCounts.set(label, (patternCounts.get(label) || 0) + 1)
      })
    })

    const repeatedPatterns = Array.from(patternCounts.entries())
      .filter(([, count]) => count > 1)
      .sort((first, second) => second[1] - first[1])
      .slice(0, 3)
      .map(([label, count]) => ({ label, count }))

    const topicStats = Array.from(topics.values())
      .map((topic) => ({
        ...topic,
        passRate: topic.totalTests > 0 ? Math.round((topic.passedTests / topic.totalTests) * 100) : 0,
      }))
      .sort((first, second) => second.attempts - first.attempts || first.topic.localeCompare(second.topic))

    return { attemptCount: history.length, passedTests, totalTests, failedAttempts, repeatedPatterns, topicStats }
  }, [history])

  useEffect(() => {
    if (!authToken) return

    fetch('http://localhost:8081/api/auth/me', {
      headers: { Authorization: `Bearer ${authToken}` },
    })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Please sign in again.')
        setCurrentUser(data)
      })
      .catch(() => {
        localStorage.removeItem('codelens-auth-token')
        setAuthToken('')
        setCurrentUser(null)
      })
      .finally(() => setAuthChecking(false))
  }, [authToken])

  async function submitAuth(event) {
    event.preventDefault()
    setAuthBusy(true)
    setAuthError('')

    try {
      const response = await fetch(`http://localhost:8081/api/auth/${authMode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: authEmail, password: authPassword }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not sign in.')

      localStorage.setItem('codelens-auth-token', data.token)
      setAuthToken(data.token)
      setCurrentUser({ email: data.email, isAdmin: data.isAdmin, role: data.role })
      setAuthPassword('')
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setAuthBusy(false)
    }
  }

  async function signOut() {
    try {
      await fetch('http://localhost:8081/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      })
    } catch {
      // Clear the local session even if the backend is temporarily unavailable.
    } finally {
      localStorage.removeItem('codelens-auth-token')
      setAuthToken('')
      setCurrentUser(null)
      setHistory([])
      setHistoryOpen(false)
      setAdminOpen(false)
      setAdminUsers([])
      setAdminLogins([])
      clearReport()
    }
  }

  async function openHistory() {
    setHistoryOpen(true)
    setAdminOpen(false)
    setHistoryLoading(true)
    setHistoryError('')
    try {
      const response = await fetch('http://localhost:8081/api/attempts', {
        headers: { Authorization: `Bearer ${authToken}` },
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not load history.')
      setHistory(Array.isArray(data) ? data : [])
    } catch (error) {
      setHistoryError(error.message)
    } finally {
      setHistoryLoading(false)
    }
  }

  function loadAttempt(attempt) {
    const question = questionData.find(
      (item) => item.title.toLowerCase() === String(attempt.questionTitle || '').toLowerCase(),
    )

    setSelectedTopic('All Topics')
    setSelectedDifficulty('All Levels')
    setSearchText('')
    if (question) setSelectedId(question.id)
    setCode(attempt.code || '')
    setLoadedAttemptTitle(attempt.questionTitle || 'saved attempt')
    clearReport()
    setHistoryOpen(false)

    window.setTimeout(() => {
      document.getElementById('coding-workspace')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 0)
  }

  async function openAdmin() {
    setAdminOpen(true)
    setHistoryOpen(false)
    setAdminLoading(true)
    setAdminError('')
    try {
      const headers = { Authorization: `Bearer ${authToken}` }
      const [usersResponse, loginsResponse] = await Promise.all([
        fetch('http://localhost:8081/api/admin/users', { headers }),
        fetch('http://localhost:8081/api/admin/logins', { headers }),
      ])
      const [usersData, loginsData] = await Promise.all([
        usersResponse.json(), loginsResponse.json(),
      ])
      if (!usersResponse.ok) throw new Error(usersData.message || 'Could not load accounts.')
      if (!loginsResponse.ok) throw new Error(loginsData.message || 'Could not load login activity.')
      setAdminUsers(Array.isArray(usersData) ? usersData : [])
      setAdminLogins(Array.isArray(loginsData) ? loginsData : [])
    } catch (error) {
      setAdminError(error.message)
    } finally {
      setAdminLoading(false)
    }
  }

  const filteredQuestions = useMemo(() => {
    const query = searchText.trim().toLowerCase()

    return questionData.filter((question) => {
      const matchesTopic =
        selectedTopic === 'All Topics' || question.topic === selectedTopic

      const matchesDifficulty =
        selectedDifficulty === 'All Levels' ||
        question.difficulty === selectedDifficulty

      const matchesSearch =
        !query ||
        question.title.toLowerCase().includes(query) ||
        question.topic.toLowerCase().includes(query) ||
        question.difficulty.toLowerCase().includes(query)

      return matchesTopic && matchesDifficulty && matchesSearch
    })
  }, [selectedTopic, selectedDifficulty, searchText])

  const selectedQuestion =
    filteredQuestions.find((question) => question.id === selectedId) ||
    filteredQuestions[0] ||
    null
  const selectedFixIt = fixItExercises.find((exercise) => exercise.id === fixItId) || fixItExercises[0]

  function chooseFixIt(id) {
    const exercise = fixItExercises.find((item) => item.id === id) || fixItExercises[0]
    setFixItId(exercise.id)
    setFixItCode(exercise.code)
    setFixItResult(null)
    setFixItHintVisible(false)
  }

  function checkFixItAnswer() {
    const correct = selectedFixIt.check(fixItCode)
    setFixItResult({ correct, message: correct ? selectedFixIt.explanation : selectedFixIt.failure })
  }

  function clearReport() {
    setResult(null)
    setErrorMessage('')
    setDatabaseStatus('')
  }

  function updateTopic(value) {
    setSelectedTopic(value)
    clearReport()
  }

  function updateDifficulty(value) {
    setSelectedDifficulty(value)
    clearReport()
  }

  function selectQuestion(value) {
    setSelectedId(Number(value))
    clearReport()
  }

  function loadQuestion() {
    if (!selectedQuestion) {
      setErrorMessage('No question is selected. Change your search or filters.')
      return
    }

    setSelectedId(selectedQuestion.id)
    setCode(selectedQuestion.starter)
    clearReport()
  }

  function resetCode() {
    setCode(selectedQuestion ? selectedQuestion.starter : initialCode)
    clearReport()
  }

  async function runAndAnalyze() {
    if (!code.trim()) {
      setErrorMessage('Please write your Java code before running it.')
      return
    }

    setLoading(true)
    setResult(null)
    setErrorMessage('')
    setDatabaseStatus('Saving attempt...')

    try {
      const questionTitle = selectedQuestion?.title ?? 'Custom Java Code'

      const [analysisResponse, executeResponse] = await Promise.all([
        fetch('http://localhost:8081/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
          body: JSON.stringify({
            code,
            language: 'java',
            questionTitle,
          }),
        }),
        fetch('http://localhost:8081/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
          body: JSON.stringify({
            code,
            questionTitle,
            questionDescription: selectedQuestion?.description || '',
            input: '',
            testCases: selectedQuestion?.testCases || [],
          }),
        }),
      ])

      if (!analysisResponse.ok) {
        throw new Error(`Analysis API returned HTTP ${analysisResponse.status}`)
      }

      if (!executeResponse.ok) {
        throw new Error(`Execution API returned HTTP ${executeResponse.status}`)
      }

      const [analysisData, executionData] = await Promise.all([
        analysisResponse.json(),
        executeResponse.json(),
      ])

      setResult({
        analysis: analysisData,
        execution: executionData,
      })

      try {
        const saveResponse = await fetch('http://localhost:8081/api/attempts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
          body: JSON.stringify({
            questionTitle,
            questionTopic: selectedQuestion?.topic || 'Other',
            language: 'java',
            code,
            analysisResult: JSON.stringify(analysisData),
            executionResult: JSON.stringify(executionData),
          }),
        })
        const saveData = await saveResponse.json()
        if (!saveResponse.ok || saveData.saved !== true) {
          throw new Error(saveData.message || `HTTP ${saveResponse.status}`)
        }
        setDatabaseStatus('Saved to database')
        if (historyOpen) openHistory()
      } catch (saveError) {
        setDatabaseStatus(`Could not save to database: ${saveError.message}`)
      }
    } catch (error) {
      setErrorMessage(
        `Could not connect to the backend. Make sure Spring Boot is running on port 8081. Details: ${error.message}`,
      )
    } finally {
      setLoading(false)
    }
  }

  const analysis = result?.analysis
  const execution = result?.execution
  const compilationFailed =
    execution?.compilationFailed === true ||
    (execution?.success === false &&
      String(execution?.message || '').toLowerCase().includes('compilation failed'))

  const issues = Array.isArray(analysis?.issues)
    ? analysis.issues
    : Array.isArray(analysis?.errors)
      ? analysis.errors
      : []

  const testCases = Array.isArray(execution?.testCases)
    ? execution.testCases
    : Array.isArray(execution?.tests)
      ? execution.tests
      : Array.isArray(analysis?.testCases)
        ? analysis.testCases
        : []

  const passedCount =
    typeof execution?.passedTests === 'number'
      ? execution.passedTests
      : testCases.filter(
          (test) => test.passed === true || test.status === 'PASSED',
        ).length

  const failedCount =
    typeof execution?.failedTests === 'number'
      ? execution.failedTests
      : testCases.filter(
          (test) => test.passed === false || test.status === 'FAILED',
        ).length

  const totalCount =
    typeof execution?.totalTests === 'number'
      ? execution.totalTests
      : testCases.length

  const firstFailedTest = testCases.find(
    (test) => test.passed === false || test.status === 'FAILED' || test.status === 'RUNTIME_ERROR' || test.status === 'TIMEOUT',
  )
  const bubbleSortIssueText = issues
    .map((issue) => String(typeof issue === 'string' ? issue : issue.title || issue.message || '').toLowerCase())
    .join(' ')
  const hasBubbleSortIssue = selectedQuestion?.title === 'Bubble Sort' && bubbleSortIssueText.includes('bubble sort')
  const hasBubbleSwapIssue = hasBubbleSortIssue && bubbleSortIssueText.includes('swap order')
  const reflectionQuestion = hasBubbleSwapIssue
    ? 'For adjacent values 5 and 1, which value should move right to keep the array ascending, and what comparison makes that happen?'
    : hasBubbleSortIssue
      ? 'On the first Bubble Sort pass, which adjacent pair should be compared first, and which loop bound lets the index reach that pair?'
      : firstFailedTest
      ? 'For this failing input [' + String(firstFailedTest.input ?? '').trim() + '], which step first makes your output differ from the expected result?'
      : issues.length > 0
        ? 'Can you trace the reported issue using the smallest input that triggers it, then predict the corrected output?'
        : selectedQuestion?.thinkingQuestion

  if (authChecking) {
    return (
      <div className="app auth-loading">
        <div className="auth-card">
          <span className="brand-icon">{'</>'}</span>
          <p>Loading your CodeLens workspace...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return (
      <div className="app auth-screen">
        <header className="topbar">
          <a className="brand" href="#home">
            <span className="brand-icon">{'</>'}</span>
            <span><strong>CodeLens AI</strong><small>CODE. LEARN. IMPROVE.</small></span>
          </a>
          <span className="topbar-right"><span className="status-dot" /> Your coding workspace</span>
        </header>
        <main className="auth-main">
          <section className="auth-card">
            <div className="eyebrow">YOUR PERSONAL CODING MENTOR</div>
            <h1>{authMode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <p className="auth-description">
              Sign in to practise Java, save your attempts, and revisit your learning history.
            </p>
            <form onSubmit={submitAuth} className="auth-form">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={authEmail}
                onChange={(event) => setAuthEmail(event.target.value)}
                placeholder="you@example.com"
              />
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                minLength={8}
                required
                value={authPassword}
                onChange={(event) => setAuthPassword(event.target.value)}
                placeholder="At least 8 characters"
              />
              {authError && <p className="auth-error" role="alert">{authError}</p>}
              <button className="primary-button auth-submit" type="submit" disabled={authBusy}>
                {authBusy ? 'Please wait...' : authMode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>
            <p className="auth-switch">
              {authMode === 'login' ? 'New to CodeLens?' : 'Already have an account?'}{' '}
              <button type="button" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError('') }}>
                {authMode === 'login' ? 'Create an account' : 'Sign in'}
              </button>
            </p>
            <p className="auth-footnote">Your password is stored as a one-way hash.</p>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-icon">{'</>'}</span>
          <span>
            <strong>CodeLens AI</strong>
            <small>CODE. LEARN. IMPROVE.</small>
          </span>
        </a>

        <div className="topbar-right">
          <span className="status-dot" />
          <span>Java Learning Workspace</span>
          <button className="topbar-action" onClick={openHistory}>History</button>
          {currentUser.isAdmin && <button className="topbar-action" onClick={openAdmin}>Admin</button>}
          <span className="signed-in-email">{currentUser.email}</span>
          <button className="topbar-action" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <main className="main-container" id="home">
        {adminOpen && (
          <section className="history-panel admin-panel" aria-labelledby="admin-title">
            <div className="history-heading">
              <div>
                <div className="eyebrow">ADMIN DASHBOARD</div>
                <h2 id="admin-title">Accounts &amp; sign-ins</h2>
                <p>Registered accounts and the latest 100 successful sign-ins. Passwords are never shown.</p>
              </div>
              <button className="topbar-action" onClick={() => setAdminOpen(false)}>Close</button>
            </div>
            {adminLoading && <p className="helper-text">Loading account data...</p>}
            {adminError && <p className="auth-error" role="alert">{adminError}</p>}
            {!adminLoading && !adminError && (
              <div className="admin-columns">
                <div>
                  <h3>Registered accounts ({adminUsers.length})</h3>
                  {adminUsers.length === 0 ? <p className="helper-text">No accounts found.</p> : (
                    <div className="admin-table-wrap"><table className="admin-table">
                      <thead><tr><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                      <tbody>{adminUsers.map((user) => <tr key={user.id}>
                        <td>{user.email}</td><td><span className={`role-pill ${user.role === 'ADMIN' ? 'admin-role' : ''}`}>{user.role}</span></td>
                        <td>{new Date(user.createdAt).toLocaleString()}</td>
                      </tr>)}</tbody>
                    </table></div>
                  )}
                </div>
                <div>
                  <h3>Recent successful sign-ins</h3>
                  {adminLogins.length === 0 ? <p className="helper-text">No successful sign-ins recorded yet. New logins will appear here.</p> : (
                    <div className="admin-table-wrap"><table className="admin-table">
                      <thead><tr><th>Email</th><th>Signed in</th></tr></thead>
                      <tbody>{adminLogins.map((login, index) => <tr key={`${login.email}-${login.loggedInAt}-${index}`}>
                        <td>{login.email}</td><td>{new Date(login.loggedInAt).toLocaleString()}</td>
                      </tr>)}</tbody>
                    </table></div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
        {historyOpen && (
          <section className="history-panel" aria-labelledby="history-title">
            <div className="history-heading">
              <div>
                <div className="eyebrow">YOUR PROGRESS</div>
                <h2 id="history-title">Attempt history</h2>
                <p>Recent code submissions saved to your account.</p>
              </div>
              <button className="topbar-action" onClick={() => setHistoryOpen(false)}>Close</button>
            </div>
            {!historyLoading && !historyError && history.length > 0 && (
              <section className="mistake-patterns" aria-labelledby="mistake-patterns-title">
                <div className="mistake-patterns-heading">
                  <div>
                    <h3 id="mistake-patterns-title">Mistake patterns</h3>
                    <p>Insights from your recent saved attempts.</p>
                  </div>
                </div>
                <div className="progress-metrics">
                  <div><strong>{historyInsights.attemptCount}</strong><span>Attempts</span></div>
                  <div><strong>{historyInsights.passedTests}/{historyInsights.totalTests}</strong><span>Tests passed</span></div>
                  <div><strong>{historyInsights.failedAttempts}</strong><span>Attempts needing review</span></div>
                </div>
                {historyInsights.repeatedPatterns.length > 0 ? (
                  <div className="pattern-list">
                    <strong>Repeated feedback</strong>
                    {historyInsights.repeatedPatterns.map((pattern) => (
                      <div className="pattern-row" key={pattern.label}>
                        <span>{pattern.label}</span>
                        <span>{pattern.count} attempts</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="helper-text">No repeated mistake pattern found yet. If the same feedback appears in future attempts, it will show up here.</p>
                )}
                <div className="topic-progress-list">
                  <strong>Progress by topic</strong>
                  {historyInsights.topicStats.map((topic) => (
                    <div className="topic-progress-row" key={topic.topic}>
                      <div className="topic-progress-heading">
                        <span>{topic.topic}</span>
                        <span>{topic.passRate}% · {topic.passedTests}/{topic.totalTests} tests · {topic.attempts} {topic.attempts === 1 ? 'attempt' : 'attempts'}</span>
                      </div>
                      <div className="topic-progress-track" role="progressbar" aria-label={`${topic.topic} test pass rate`} aria-valuenow={topic.passRate} aria-valuemin="0" aria-valuemax="100">
                        <div className="topic-progress-fill" style={{ width: `${topic.passRate}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {historyLoading && <p className="helper-text">Loading your history...</p>}
            {historyError && <p className="auth-error" role="alert">{historyError}</p>}
            {!historyLoading && !historyError && history.length === 0 && (
              <p className="helper-text">No saved attempts yet. Run a question and it will appear here.</p>
            )}
            <div className="history-list">
              {history.map((attempt) => {
                const executionResult = parseStoredResult(attempt.executionResult)
                const analysisResult = parseStoredResult(attempt.analysisResult)
                const testCases = Array.isArray(executionResult.testCases) ? executionResult.testCases : []
                const passed = Number(executionResult.passedTests ?? testCases.filter((test) => test.passed === true).length)
                const total = Number(executionResult.totalTests ?? testCases.length)
                const compilationFailed = executionResult.compilationFailed === true
                const failureHint = (compilationFailed || executionResult.success === false || (total > 0 && passed < total))
                  ? executionResult.hint
                  : ''
                const issues = Array.isArray(analysisResult.issues)
                  ? analysisResult.issues
                  : Array.isArray(analysisResult.errors) ? analysisResult.errors : []
                const status = compilationFailed
                  ? 'Compilation failed'
                  : total > 0
                    ? passed + '/' + total + ' passed'
                    : executionResult.success === true ? 'Executed' : 'No tests run'

                return (
                  <article className="history-card" key={attempt.id}>
                    <div className="history-card-heading">
                      <div>
                        <h3>{attempt.questionTitle}</h3>
                        <p>{attempt.language} · {new Date(attempt.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="history-card-actions">
                        <span className={compilationFailed || (total > 0 && passed < total) ? 'history-score history-score-failed' : 'history-score'}>
                          {status}
                        </span>
                        <button type="button" className="topbar-action" onClick={() => loadAttempt(attempt)}>
                          Load this attempt
                        </button>
                      </div>
                    </div>

                    {(failureHint || analysisResult.learningHint || analysisResult.hint || issues.length > 0) && (
                      <div className="history-feedback">
                        <strong>Learning feedback</strong>
                        {(failureHint || analysisResult.learningHint || analysisResult.hint) && (
                          <p>{failureHint || analysisResult.learningHint || analysisResult.hint}</p>
                        )}
                        {issues.length > 0 && (
                          <ul>
                            {issues.map((issue, index) => (
                              <li key={index}>
                                {typeof issue === 'string' ? issue : issue.message || issue.description || issue.title || 'Review this issue.'}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {compilationFailed && (
                      <p className="helper-text">Tests were not run because the code did not compile.</p>
                    )}

                    {testCases.length > 0 && (
                      <details>
                        <summary>View test case results ({passed}/{total} passed)</summary>
                        <div className="history-tests">
                          {testCases.map((test, index) => (
                            <div className="history-test" key={index}>
                              <strong>Test {test.testNumber || index + 1}: {test.status || (test.passed ? 'PASSED' : 'FAILED')}</strong>
                              {test.input !== undefined && <p><b>Input:</b> {String(test.input)}</p>}
                              {test.expectedOutput !== undefined && <p><b>Expected:</b> {String(test.expectedOutput)}</p>}
                              {test.actualOutput !== undefined && <p><b>Actual:</b> {String(test.actualOutput)}</p>}
                            </div>
                          ))}
                        </div>
                      </details>
                    )}

                    {(executionResult.output || executionResult.error) && (
                      <details>
                        <summary>View execution output</summary>
                        {executionResult.output && <pre className="output-box">{executionResult.output}</pre>}
                        {executionResult.error && <pre className="output-box error-box">{executionResult.error}</pre>}
                      </details>
                    )}

                    <details>
                      <summary>View submitted code</summary>
                      <pre className="output-box">{attempt.code}</pre>
                    </details>
                  </article>
                )
              })}
            </div>
          </section>
        )}
        <section className="hero">
          <div className="eyebrow">YOUR PERSONAL CODING MENTOR</div>
          <h1>
            Debug smarter.
            <br />
            <span>Learn faster.</span>
          </h1>
          <p>
            Practise coding, understand your mistakes, and improve your
            problem-solving skills with step-by-step analysis.
          </p>

          <div className="hero-stats">
            <div>
              <strong>{questionData.length}</strong>
              <span>Coding questions</span>
            </div>
            <div>
              <strong>{topics.length}</strong>
              <span>Topics</span>
            </div>
            <div>
              <strong>{testedQuestionCount}/{questionData.length}</strong>
              <span>Questions with tests</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Difficulty levels</span>
            </div>
          </div>
          <button
            type="button"
            className="run-button fixit-launch"
            onClick={() => setFixItOpen((open) => !open)}
          >
            {fixItOpen ? 'Close Fix-It Practice' : 'Try Fix-It Practice'}
          </button>
        </section>

        {fixItOpen && (
          <section className="fixit-panel" aria-labelledby="fixit-title">
            <div className="fixit-heading">
              <div>
                <div className="eyebrow">BUG HUNT</div>
                <h2 id="fixit-title">Fix-It Practice</h2>
                <p>Find the mistake, change the code, then check your fix.</p>
              </div>
              <label className="fixit-picker">
                <span>Choose a mistake</span>
                <select value={fixItId} onChange={(event) => chooseFixIt(event.target.value)}>
                  {fixItExercises.map((exercise) => (
                    <option key={exercise.id} value={exercise.id}>{exercise.title}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="fixit-task">
              <span className="fixit-topic">{selectedFixIt.topic}</span>
              <p>{selectedFixIt.prompt}</p>
            </div>

            <div className="editor-container fixit-editor">
              <Editor
                key={`fixit-${selectedFixIt.id}`}
                height="330px"
                language="java"
                theme="vs-dark"
                value={fixItCode}
                onChange={(value) => {
                  setFixItCode(value ?? '')
                  setFixItResult(null)
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',
                  tabSize: 4,
                  padding: { top: 14 },
                }}
              />
            </div>

            <div className="fixit-actions">
              <div>
                <button type="button" className="reset-button" onClick={() => setFixItHintVisible((visible) => !visible)}>
                  {fixItHintVisible ? 'Hide hint' : 'Show hint'}
                </button>
                <button type="button" className="reset-button" onClick={() => chooseFixIt(fixItId)}>
                  Reset exercise
                </button>
              </div>
              <button type="button" className="run-button" onClick={checkFixItAnswer}>
                Check my fix
              </button>
            </div>

            {fixItHintVisible && <p className="fixit-hint"><strong>Hint:</strong> {selectedFixIt.hint}</p>}
            {fixItResult && (
              <div className={`fixit-feedback ${fixItResult.correct ? 'fixit-success' : 'fixit-retry'}`} role="status">
                <strong>{fixItResult.correct ? 'Correct fix!' : 'Not quite yet'}</strong>
                <p>{fixItResult.message}</p>
              </div>
            )}
          </section>
        )}

        <section className="question-browser">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PRACTICE LIBRARY</div>
              <h2>Choose a coding challenge</h2>
              <p>Search questions or filter by topic and difficulty.</p>
            </div>
            <span className="count-pill">
              {filteredQuestions.length} questions
            </span>
          </div>

          <div className="filter-grid">
            <div className="filter-control">
              <label htmlFor="question-search">Search question</label>
              <input
                id="question-search"
                type="search"
                placeholder="Search e.g. Two Sum..."
                value={searchText}
                onChange={(event) => {
                  setSearchText(event.target.value)
                  clearReport()
                }}
              />
            </div>

            <div className="filter-control">
              <label htmlFor="topic-filter">Topic</label>
              <select
                id="topic-filter"
                value={selectedTopic}
                onChange={(event) => updateTopic(event.target.value)}
              >
                <option value="All Topics">All Topics</option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>

            <div className="filter-control">
              <label htmlFor="difficulty-filter">Difficulty</label>
              <select
                id="difficulty-filter"
                value={selectedDifficulty}
                onChange={(event) => updateDifficulty(event.target.value)}
              >
                <option value="All Levels">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="filter-control question-filter">
              <label htmlFor="question-filter">Question</label>
              <select
                id="question-filter"
                value={selectedQuestion?.id ?? ''}
                onChange={(event) => selectQuestion(event.target.value)}
                disabled={filteredQuestions.length === 0}
              >
                {filteredQuestions.length === 0 ? (
                  <option value="">No matching questions</option>
                ) : (
                  filteredQuestions.map((question) => (
                    <option key={question.id} value={question.id}>
                      {String(question.id).padStart(2, '0')} — {question.title}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          {selectedQuestion ? (
            <div className="question-details">
              <div className="question-title-line">
                <span className="question-number">
                  QUESTION {String(selectedQuestion.id).padStart(2, '0')}
                </span>
                <h3>{selectedQuestion.title}</h3>
                <span className={`difficulty ${selectedQuestion.difficulty.toLowerCase()}`}>
                  {selectedQuestion.difficulty}
                </span>
              </div>

              <p>{selectedQuestion.description}</p>

              <div className="question-info-grid">
                <div>
                  <span className="info-label">TOPIC</span>
                  <strong>{selectedQuestion.topic}</strong>
                </div>
                <div>
                  <span className="info-label">SAMPLE INPUT</span>
                  <p className="sample-text">{selectedQuestion.exampleInput}</p>
                </div>
                <div>
                  <span className="info-label">SAMPLE OUTPUT & CONSTRAINTS</span>
                  <p className="sample-text">{selectedQuestion.exampleOutput}</p>
                  <p>{selectedQuestion.constraints}</p>
                </div>
              </div>

              <button type="button" className="load-button" onClick={loadQuestion}>
                Load Question into Editor →
              </button>
            </div>
          ) : (
            <div className="empty-state">
              <h3>No results found</h3>
              <p>Try another search term or change the topic and difficulty filters.</p>
              <button
                type="button"
                className="reset-button"
                onClick={() => {
                  setSearchText('')
                  setSelectedTopic('All Topics')
                  setSelectedDifficulty('All Levels')
                  setSelectedId(1)
                  clearReport()
                }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        <section id="coding-workspace" className="workspace">
          <div className="workspace-header">
            <div>
              <div className="eyebrow">CODING WORKSPACE</div>
              <h2>Write your solution</h2>
              {loadedAttemptTitle && (
                <p className="loaded-attempt-note">
                  Loaded saved {loadedAttemptTitle} code. Review it and run when ready.
                </p>
              )}
              <p>
                {selectedQuestion
                  ? `Selected: ${selectedQuestion.title}. Load the question before coding.`
                  : 'Search and select a question to get started.'}
              </p>
            </div>
            <span className="language-tag">Java</span>
          </div>

          <div className="editor-container">
            <Editor
              key={selectedQuestion?.id ?? 'custom'}
              height="420px"
              language="java"
              theme="vs-dark"
              value={code}
              onChange={(value) => {
                setCode(value ?? '')
                setLoadedAttemptTitle('')
              }}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                tabSize: 4,
                padding: { top: 18 },
              }}
            />
          </div>

          <div className="editor-footer">
            <span>Tip: test your logic with edge cases.</span>
            <div className="editor-buttons">
              <button type="button" className="reset-button" onClick={resetCode}>
                Reset Code
              </button>
              <button
                type="button"
                className="run-button"
                onClick={runAndAnalyze}
                disabled={loading}
              >
                {loading ? 'Analyzing...' : '▶ Run & Analyze'}
              </button>
            </div>
          </div>
        </section>

        <section className="result-panel">
          <div className="result-heading">
            <div>
              <div className="result-eyebrow">FEEDBACK & INSIGHTS</div>
              <h2>Analysis report</h2>
            </div>
            <span className="report-icon">✦</span>
          </div>

          {!result && !loading && !errorMessage && (
            <div className="empty-state">
              <div className="empty-icon">⌘</div>
              <h3>Your report will appear here</h3>
              <p>
                Write your Java code and click Run & Analyze to see feedback
                returned by your backend.
              </p>
            </div>
          )}

          {loading && (
            <div className="empty-state">
              <div className="empty-icon">↻</div>
              <h3>Analyzing your code...</h3>
              <p>Please wait while the backend processes your submission.</p>
            </div>
          )}

          {errorMessage && (
            <div className="result-content">
              <div className="issue-card">
                <span className="issue-number">!</span>
                <p>{errorMessage}</p>
              </div>
            </div>
          )}

          {result && (
            <div className="result-content">
              <p className="result-message">
                {(compilationFailed && 'Compilation failed. Review the compiler message and learning hint below; tests were not run.') ||
                  analysis?.message ||
                  analysis?.summary ||
                  'Analysis completed. Review the report below.'}
              </p>

              <div className="checks-list">
                <div className="check-row">
                  <span>Code analysis</span>
                  <span className="check-status">
                    {analysis ? 'Received' : 'Unavailable'}
                  </span>
                </div>
                <div className="check-row">
                  <span>Execution response</span>
                  <span className="check-status">
                    {execution ? 'Received' : 'Unavailable'}
                  </span>
                </div>
                <div className="check-row">
                  <span>Database</span>
                  <span className="check-status">
                    {databaseStatus || 'Not saved'}
                  </span>
                </div>
                <div className="check-row">
                  <span>Compilation / execution</span>
                  <span className="check-status">
                    {compilationFailed
                      ? 'Compilation failed'
                      : execution?.success === true
                      ? 'Successful'
                      : execution?.success === false
                        ? 'Needs attention'
                        : 'Check output'}
                  </span>
                </div>
              </div>

              <div className="test-results-section">
                <h3>Test results</h3>

                {!compilationFailed && <div className="test-summary">
                  <div className="test-summary-card">
                    <span>Total tests</span>
                    <strong>{totalCount}</strong>
                  </div>
                  <div className="test-summary-card">
                    <span>Passed</span>
                    <strong>{passedCount}</strong>
                  </div>
                  <div className="test-summary-card">
                    <span>Failed</span>
                    <strong>{failedCount}</strong>
                  </div>
                </div>}

                {compilationFailed && (
                  <p className="helper-text">
                    Tests not run — compilation failed. Fix the compiler error, then run the code again.
                  </p>
                )}

                {!compilationFailed && testCases.length === 0 && (
                  <p className="helper-text">
                    No automated test cases were returned by the backend.
                    Execution output below shows the result of running your code.
                  </p>
                )}

                {testCases.map((test, index) => {
                  const passed =
                    test.passed === true || test.status === 'PASSED'

                  return (
                    <div className="issue-card test-case-card" key={index}>
                      <div>
                        <div className="test-case-heading">
                          <h4>{test.name || `Test case ${index + 1}`}</h4>
                          <span className={`test-status ${passed ? 'test-passed' : 'test-failed'}`}>
                            {passed ? 'PASSED' : 'FAILED'}
                          </span>
                        </div>

                        {test.message && <p>{test.message}</p>}
                        {test.description && <p>{test.description}</p>}

                        {test.input !== undefined && (
                          <p>
                            <strong>Input:</strong> {String(test.input)}
                          </p>
                        )}

                        {test.expectedOutput !== undefined && (
                          <p>
                            <strong>Expected:</strong>{' '}
                            {String(test.expectedOutput)}
                          </p>
                        )}

                        {test.actualOutput !== undefined && (
                          <p>
                            <strong>Actual:</strong>{' '}
                            {String(test.actualOutput)}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="output-section">
                <h3>Execution output</h3>
                <pre className="output-box">
                  {execution?.output ??
                    execution?.stdout ??
                    execution?.result ??
                    'No output was returned by the backend.'}
                </pre>
              </div>

              {(execution?.error || execution?.stderr) && (
                <div className="issues-section">
                  <h3>Compilation / execution errors</h3>
                  <pre className="output-box error-box">
                    {execution.error || execution.stderr}
                  </pre>
                </div>
              )}

              <div className="issues-section">
                <h3>Issues to review</h3>

                {compilationFailed && (
                  <div className="issue-card">
                    <span className="issue-number">!</span>
                    <p>{execution?.hint || 'Fix the compilation error before running tests.'}</p>
                  </div>
                )}

                {!compilationFailed && (execution?.success === false || failedCount > 0) && execution?.hint && (
                  <div className="issue-card">
                    <span className="issue-number">!</span>
                    <p>{execution.hintSource === 'ai' && <strong>AI feedback: </strong>}{execution.hint}</p>
                  </div>
                )}

                {issues.length === 0 && !compilationFailed ? (
                  <p className="result-message">
                    {failedCount > 0
                      ? 'The analyzer did not find a static pattern, but one or more tests show the code is incorrect. Use the suggested correction and failed test details above.'
                      : analysis?.message ||
                        analysis?.summary ||
                        'No structured issues were returned. Test your code with more inputs.'}
                  </p>
                ) : (
                  issues.map((issue, index) => (
                    <div className="issue-card" key={index}>
                      <span className="issue-number">{index + 1}</span>
                      <p>
                        {typeof issue === 'string'
                          ? issue
                          : <>
                              {issue.title && <strong>{issue.title}{issue.line ? ` · Line ${issue.line}` : ''}: </strong>}
                              {issue.message || issue.description || JSON.stringify(issue)}
                              {issue.fix && <><br /><strong>Fix: </strong>{issue.fix}</>}
                            </>}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="learning-hint">
                <h3>Learning hint</h3>
                <p>
                  {execution?.hintSource === 'ai' && <strong>AI feedback: </strong>}
                  {(execution?.hintSource === 'ai' && execution?.hint) ||
                    (compilationFailed && execution?.hint) ||
                    ((execution?.success === false || failedCount > 0) && execution?.hint) ||
                    analysis?.learningHint ||
                    analysis?.hint ||
                    analysis?.suggestion ||
                    execution?.hint ||
                    selectedQuestion?.hint ||
                    'Select a question to see a learning hint.'}
                </p>

                {selectedQuestion && (
                  <div className="thinking-question">
                    <h4>Think about this</h4>
                    <p>{reflectionQuestion}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        <section className="how-it-works">
          <div className="eyebrow">YOUR LEARNING LOOP</div>
          <h2>Improve one attempt at a time</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <span className="feature-number">01</span>
              <h3>Choose a challenge</h3>
              <p>Select a topic and difficulty that match your current skill level.</p>
            </div>
            <div className="feature-card">
              <span className="feature-number">02</span>
              <h3>Write and analyze</h3>
              <p>Submit your Java code to the connected backend and inspect the response.</p>
            </div>
            <div className="feature-card">
              <span className="feature-number">03</span>
              <h3>Learn and retry</h3>
              <p>Understand the feedback, edit your logic, and test your code again.</p>
            </div>
          </div>

          <div className="safety-note">
            <strong>Development note:</strong> This frontend depends on your
            Spring Boot backend for code analysis and execution. Use a secure
            sandbox before exposing code execution publicly.
          </div>
        </section>
      </main>

      <footer className="page-footer">
        CodeLens AI · A practice workspace for learning programming through feedback.
      </footer>
    </div>
  )
}

export default App
