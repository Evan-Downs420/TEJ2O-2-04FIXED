/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by:Evan
 * Created on: Feb 2026
 * This program check the temperture through mirco bit
*/

basic.showString('Hello, World!')

basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    let temperature = input.temperature()
    basic.clearScreen()
    basic.showString("The temperature is:")
    basic.showNumber(temperature)
})
