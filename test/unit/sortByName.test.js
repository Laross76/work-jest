const sorting = require("../../app");

// describe("Books names test suit", () => {
//   it("Books names should be sorted in ascending order", () => {
//     expect(
//       sorting.sortByName([
//         "Гарри Поттер",
//         "Властелин Колец",
//         "Волшебник изумрудного города",
//       ])
//     ).toEqual([
//       "Властелин Колец",
//       "Волшебник изумрудного города",
//       "Гарри Поттер",
//     ]);
//   });
// });


describe("Books names test suit", () => {
  test("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];
    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const ouput = sorting.sortByName(input);

    expect(ouput).toEqual(expected);
  });
});

 // Новый тест для покрытия return 0 (равные строки, case-insensitive)
  test("should handle equal strings (case-insensitive)", () => {
    const input = ["Яблоко", "яблоко", "Банан"];
    const result = sorting.sortByName(input);
    // Порядок равных не гарантирован, но return 0 сработает для "Яблоко" и "яблоко"
    expect(result).toEqual(["Банан", "Яблоко", "яблоко"]); // Ожидаемый порядок после сортировки
  });

  // Тест для пустого массива 
  test("should handle empty array", () => {
    const input = [];
    const result = sorting.sortByName(input);
    expect(result).toEqual([]);
  });

  // Тест для массива с одним элементом 
  test("should handle array with one element", () => {
    const input = ["Гарри Поттер"];
    const result = sorting.sortByName(input);
    expect(result).toEqual(["Гарри Поттер"]);
  });

  // Дополнительный тест для смешанного случая (чтобы убедиться в покрытии branches)
  test("should sort mixed case and order", () => {
    const input = ["яблоко", "Апельсин", "банан", "Вишня"];
    const result = sorting.sortByName(input);
    expect(result).toEqual(["Апельсин", "банан", "Вишня", "яблоко"]);
  });

