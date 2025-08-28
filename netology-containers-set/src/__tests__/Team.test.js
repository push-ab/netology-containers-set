import Team from '../js/Team';
import Character from '../js/Character';

test('should add character to team', () => {
  const team = new Team();
  const character = new Character('Лучник');
  team.add(character);
  expect(team.toArray()).toEqual([character]);
});

test('should throw error when adding duplicate character', () => {
  const team = new Team();
  const character = new Character('Лучник');
  team.add(character);
  expect(() => team.add(character)).toThrow('Этот персонаж уже добавлен в команду');
});

test('should add multiple characters without duplicates', () => {
  const team = new Team();
  const char1 = new Character('Лучник');
  const char2 = new Character('Мечник');
  const char3 = new Character('Маг');
  team.addAll(char1, char2, char3, char1);
  expect(team.toArray()).toEqual([char1, char2, char3]);
});

test('should convert Set to array', () => {
  const team = new Team();
  const character = new Character('Лучник');
  team.add(character);
  const result = team.toArray();
  expect(Array.isArray(result)).toBe(true);
  expect(result).toHaveLength(1);
});
